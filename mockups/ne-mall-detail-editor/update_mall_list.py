#!/usr/bin/env python3
"""엔이티처 수업교구몰 목록(영어·중국어·일본어)을 읽어 mall-list.json 으로 저장.

교구몰 상세 에디터(mall-detail-editor.html)가 같은 폴더의 mall-list.json 을 읽어
목록 페이지의 기존 카드로 써요. 저장소 Actions 탭 > 교구몰 목록 갱신 > Run workflow 로 필요할 때 실행해요.
직접 돌릴 때:  python3 update_mall_list.py
"""
import json, re, sys, urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

LANGS = [('en', 'english', 1), ('cn', 'chinese', 2), ('jp', 'japanese', 3)]
LI = re.compile(
    r'<li><a href="/[a-z]+/mall/(\d+)\?categoryType=\d"><div class="img_box"><img src="([^"]+)"[^>]*/></div>'
    r'<div class="txt_box"><p class="tit">(.*?)</p><p class="desc">(.*?)</p></div></a></li>', re.S)


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (mall-list updater)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8')


def main():
    out = {}
    for key, site, cat in LANGS:
        html = fetch(f'https://www.neteacher.co.kr/{site}/mall?categoryType={cat}')
        a = html.find('<ul class="mall_thumb_list')
        b = html.find('</ul>', a)
        if a < 0 or b < 0:
            sys.exit(f'{site}: 목록(ul.mall_thumb_list)을 찾지 못했어요')
        items = [[int(n), img, tit, desc] for n, img, tit, desc in LI.findall(html[a:b])]
        if not items:
            sys.exit(f'{site}: 카드를 하나도 찾지 못했어요 (사이트 구조가 바뀌었을 수 있어요)')
        out[key] = items
        print(f'{site}: {len(items)}개')

    path = Path(__file__).with_name('mall-list.json')
    old = json.loads(path.read_text(encoding='utf-8')) if path.exists() else {}
    if old.get('list') == out:
        print('바뀐 내용 없음')
        return
    kst = datetime.now(timezone(timedelta(hours=9)))
    data = {'date': kst.strftime('%Y-%m-%d %H:%M'), 'list': out}
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
    print('mall-list.json 갱신')


if __name__ == '__main__':
    main()
