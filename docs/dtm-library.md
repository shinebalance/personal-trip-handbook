# DTM Toolbox の運用

朝のDTM機能講座のうち、保存を依頼されたテクニックを収録する。全講座を無条件で転載しない。

- 記事データ: `src/dtm/tips/<id>.json` （1記事1ファイル）。
- 既存記事とID・機能名を比較し、重複時は追記・更新する。
- 既存記事の形式に従い、id、title、product（Logic Pro / Nexus 5）、date（YYYY-MM-DD）、tags、summary、steps、example、note、source を設定する。
- 操作手順は公式マニュアルで確認し、出典を明記する。実機未検証の設定値は目安として扱う。
- 個人情報・未公開楽曲の情報・認証情報は登録しない。リポジトリとGitHub Pagesは公開。
- mainへの反映後、既存のPagesワークフローが再ビルド・公開する。
- 実践済みチェックとメモはブラウザのlocalStorage。端末間同期やGitへの自動書き戻しは行わない。

## URL

- `#/`: Personal Handbook
- `#/dtm`: DTM Toolbox
- `#/dtm/<id>`: 記事詳細
- `#/spots`・`#/wishes`・`#/itinerary`・`#/notes`・`#/picross`: 既存の旅行しおり（従来の詳細URLも維持）

## 図解

各Tipsには原理や処理前後を示す図解を追加する。`src/TipDiagram.tsx` の記事ID別定義とSVGを編集する。模式図であることを明記する。外部ライブラリ不要。
