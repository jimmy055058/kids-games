# 小腦袋森林、英文小島、注音小鎮、生活小鎮

給五到七歲孩子的網頁遊戲，中文介面，可以加到手機主畫面離線玩。

- `forest/`：小腦袋森林，40 款動腦和拇指遊戲，120 隻動物的圖鑑
- `english/`：英文小島，10 款聽力和單字遊戲
- `town/`：注音小鎮，八款注音遊戲和打烏雲怪
- `life/`：生活小鎮，六款數錢和看時鐘的遊戲、裝扮店
- `backup.js`、`menu.js`：不是從主畫面打開的提醒，和四個遊戲一起備份
- `nav.js`：四個首頁最上面換地方的那一列
- `wear.js`：動物的帽子和手拿的東西，四個地方共用
- `sw.js`、`offline.js`：離線儲存
- `tools/update.py`：改過任何檔案後要執行一次，玩家才會收到新版

進度只存在玩家自己的裝置裡，不會傳到任何地方。

字型：jf open 粉圓（Huninn），以及由 SIL International 的 Andika 改作的 Kids Latin。都採用 SIL Open Font License，授權文字在 `fonts/`。這裡放的是只含所需文字的子集。
語音：中文以聯發創新基地 BreezyVoice（Apache-2.0）合成，英文以 Kokoro 語音合成模型製作。
注音符號發音和筆順：2017 © 教育部，國語注音符號手冊-開放部件，依「創用CC 姓名標示 4.0 國際版」（https://creativecommons.org/licenses/by/4.0/deed.zh_TW）使用，聲音轉為 MP3 並調整音量，筆順取中心線。
