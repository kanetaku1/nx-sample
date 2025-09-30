'use client';
// 🔽 ライブラリから関数とコンポーネントをインポート
import { getGreeting, getGreeting2, getGreeting3 } from '@my-monorepo/utils';
import { MyMonorepoUiComponents } from '@my-monorepo/ui-components';

export default function Index() {
  // getGreeting() を呼び出してメッセージを取得
  const message = getGreeting();
  const message2 = getGreeting2();
  const message3 = getGreeting3();
  return (
    <div>
      {/* 🔽 utilsライブラリの関数の結果を表示 */}
      <h2>{message}</h2>
      <h2>{message2}</h2>
      <h2>{message3}</h2>
      <hr />

      {/* 🔽 ui-componentsライブラリのコンポーネントを表示 */}
      <MyMonorepoUiComponents />
    </div>
  );
}