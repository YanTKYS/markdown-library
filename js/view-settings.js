/*
 * Markdown Library — 表示の調整（ミーカガン検証適用：Issue #16）
 *
 * 「文字拡大」と「高コントラスト」を独立に切り替え、<html> の属性に反映する。
 *   data-text="large" ／ data-contrast="high"（見た目は css/miikagan.css）
 * 画面の内容（検索条件・選択中の文書・本文・フォーカス）には触れないため、切り替えても初期化されない。
 * 新たな保存はしない（再読み込みで初期状態に戻る）。
 * 高コントラストの初期状態は端末の設定（prefers-contrast: more）に従う。
 * 利用者が自分で切り替えるまでは、端末設定の変更にも追従する。
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var morePreferred = window.matchMedia ? window.matchMedia('(prefers-contrast: more)') : null;

  var state = {
    text: false,
    contrast: !!(morePreferred && morePreferred.matches)
  };
  var chosenByUser = { text: false, contrast: false };

  function setAttr(name, on, value) {
    if (on) {
      root.setAttribute(name, value);
    } else {
      root.removeAttribute(name);
    }
  }

  function apply() {
    setAttr('data-text', state.text, 'large');
    setAttr('data-contrast', state.contrast, 'high');

    var buttons = document.querySelectorAll('[data-view-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      var key = buttons[i].getAttribute('data-view-toggle');
      buttons[i].setAttribute('aria-pressed', state[key] ? 'true' : 'false');
    }
  }

  // 画面描画前に属性を付け、表示のちらつきを避ける。
  apply();

  if (morePreferred) {
    var follow = function (event) {
      if (chosenByUser.contrast) return;
      state.contrast = event.matches;
      apply();
    };
    if (morePreferred.addEventListener) {
      morePreferred.addEventListener('change', follow);
    } else if (morePreferred.addListener) {
      morePreferred.addListener(follow);
    }
  }

  function bind() {
    apply();
    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-view-toggle]');
      if (!button) return;
      var key = button.getAttribute('data-view-toggle');
      if (!(key in state)) return;

      state[key] = !state[key];
      chosenByUser[key] = true;
      apply();
      // 文字拡大で配置が変わっても、押したボタンを画面内に保つ（フォーカスはそのまま）。
      if (button.scrollIntoView) button.scrollIntoView({ block: 'nearest' });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
