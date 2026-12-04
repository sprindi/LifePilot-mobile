const localStorage=window.lifePilot.storage;
const chineseSyllables={"听一听，想一想，说一说。": ["tīng", "yī", "tīng", "，", "xiǎng", "yī", "xiǎng", "，", "shuō", "yī", "shuō", "。"], "中文 · HSK 3 · 晚间听力室": ["zhōng", "wén", " · HSK 3 · ", "wǎn", "jiān", "tīng", "lì", "shì"], "日常生活": ["rì", "cháng", "shēng", "huó"], "饮食": ["yǐn", "shí"], "购物与金钱": ["gòu", "wù", "yǔ", "jīn", "qián"], "学习与目标": ["xué", "xí", "yǔ", "mù", "biāo"], "习惯与健康": ["xí", "guàn", "yǔ", "jiàn", "kāng"], "人际关系": ["rén", "jì", "guān", "xì"], "出门探索": ["chū", "mén", "tàn", "suǒ"], "我昨天做了什么？": ["wǒ", "zuó", "tiān", "zuò", "le", "shén", "me", "？"], "聊聊日常生活": ["liáo", "liáo", "rì", "cháng", "shēng", "huó"], "我的周末": ["wǒ", "de", "zhōu", "mò"], "我喜欢和不喜欢的东西": ["wǒ", "xǐ", "huān", "hé", "bù", "xǐ", "huān", "de", "dōng", "xī"], "用中文聊咖啡": ["yòng", "zhōng", "wén", "liáo", "kā", "fēi"], "中餐馆点菜指南": ["zhōng", "cān", "guǎn", "diǎn", "cài", "zhǐ", "nán"], "你小气吗？": ["nǐ", "xiǎo", "qì", "ma", "？"], "网上购物还是去商店？": ["wǎng", "shàng", "gòu", "wù", "hái", "shì", "qù", "shāng", "diàn", "？"], "一起买菜做饭": ["yì", "qǐ", "mǎi", "cài", "zuò", "fàn"], "那些傻傻的遗憾": ["nà", "xiē", "shǎ", "shǎ", "de", "yí", "hàn"], "我听得懂中文，却说不出来": ["wǒ", "tīng", "de", "dǒng", "zhōng", "wén", "，", "què", "shuō", "bù", "chū", "lái"], "我理想的工作": ["wǒ", "lǐ", "xiǎng", "de", "gōng", "zuò"], "午睡是坏习惯吗？": ["wǔ", "shuì", "shì", "huài", "xí", "guàn", "ma", "？"], "健康的习惯": ["jiàn", "kāng", "de", "xí", "guàn"], "聊聊天气": ["liáo", "liáo", "tiān", "qì"], "在中国的尴尬经历": ["zài", "zhōng", "guó", "de", "gān", "gà", "jīng", "lì"], "我们讨厌彼此吗？": ["wǒ", "men", "tǎo", "yàn", "bǐ", "cǐ", "ma", "？"], "她的生日": ["tā", "de", "shēng", "rì"], "小白菜的故事": ["xiǎo", "bái", "cài", "de", "gù", "shì"], "去西安旅行": ["qù", "xī", "ān", "lǚ", "xíng"], "你喜欢什么动物？": ["nǐ", "xǐ", "huān", "shén", "me", "dòng", "wù", "？"], "正在听": ["zhèng", "zài", "tīng"], "接下来": ["jiē", "xià", "lái"], "选择下一个视频": ["xuǎn", "zé", "xià", "yí", "gè", "shì", "pín"], "▶ 播放": ["▶ ", "bō", "fàng"], "↖ 接着听": ["↖ ", "jiē", "zhe", "tīng"], "继续听": ["jì", "xù", "tīng"], "再听一次": ["zài", "tīng", "yī", "cì"], "收藏": ["shōu", "cáng"], "取消收藏": ["qǔ", "xiāo", "shōu", "cáng"], "标记为已看": ["biāo", "jì", "wèi", "yǐ", "kàn"], "★ 已看完": ["★ ", "yǐ", "kàn", "wán"], "✓ 已看完": ["✓ ", "yǐ", "kàn", "wán"], "观看进度": ["guān", "kàn", "jìn", "dù"], "准备好就开始": ["zhǔn", "bèi", "hǎo", "jiù", "kāi", "shǐ"], "已完成": ["yǐ", "wán", "chéng"], "开始听吧": ["kāi", "shǐ", "tīng", "ba"], "真棒": ["zhēn", "bàng"], "晚间听力": ["wǎn", "jiān", "tīng", "lì"], "每天 · 中国时间": ["měi", "tiān", " · ", "zhōng", "guó", "shí", "jiān"], "听力难度说明": ["tīng", "lì", "nán", "dù", "shuō", "míng"], "中级入门": ["zhōng", "jí", "rù", "mén"], "HSK 3–4 · 挑战": ["HSK 3–4 · ", "tiǎo", "zhàn"], "初级 · 复习": ["chū", "jí", " · ", "fù", "xí"], "初级": ["chū", "jí"], "懒人中文": ["lǎn", "rén", "zhōng", "wén"], "中文学习播客": ["zhōng", "wén", "xué", "xí", "bō", "kè"], "每日中文播客": ["měi", "rì", "zhōng", "wén", "bō", "kè"], "安迪和莎拉中文": ["ān", "dí", "hé", "shā", "lā", "zhōng", "wén"], "慢速中文": ["màn", "sù", "zhōng", "wén"], "克洛伊中文课": ["kè", "luò", "yī", "zhōng", "wén", "kè"], "⚙ 听力设置": ["⚙ ", "tīng", "lì", "shè", "zhì"], "你的听力习惯": ["nǐ", "de", "tīng", "lì", "xí", "guàn"], "关闭设置": ["guān", "bì", "shè", "zhì"], "每天的视频数量": ["měi", "tiān", "de", "shì", "pín", "shuò", "liàng"], "从上次的位置继续": ["cóng", "shàng", "cì", "de", "wèi", "zhì", "jì", "xù"], "应用内学习提醒": ["yìng", "yòng", "nèi", "xué", "xí", "tí", "xǐng"], "开始 · 中国时间": ["kāi", "shǐ", " · ", "zhōng", "guó", "shí", "jiān"], "结束 · 中国时间": ["jié", "shù", " · ", "zhōng", "guó", "shí", "jiān"], "保存设置": ["bǎo", "cún", "shè", "zhì"], "安排晚间学习时间和听力节奏。": ["ān", "pái", "wǎn", "jiān", "xué", "xí", "shí", "jiān", "hé", "tīng", "lì", "jié", "zòu", "。"], "应用内提醒需要打开网页。桌面提醒需单独设置。": ["yìng", "yòng", "nèi", "tí", "xǐng", "xū", "yào", "dǎ", "kāi", "wǎng", "yè", "。", "zhuō", "miàn", "tí", "xǐng", "xū", "dān", "dú", "shè", "zhì", "。"], "原视频 ↗": ["yuán", "shì", "pín", " ↗"], "关闭": ["guān", "bì"], "笔记": ["bǐ", "jì"], "注意活动的顺序和时间表达。": ["zhù", "yì", "huó", "dòng", "de", "shùn", "xù", "hé", "shí", "jiān", "biǎo", "dá", "。"], "从早到晚了解一天的生活。": ["cóng", "zǎo", "dào", "wǎn", "liǎo", "jiě", "yī", "tiān", "de", "shēng", "huó", "。"], "说出他们周末做的三件事。": ["shuō", "chū", "tā", "men", "zhōu", "mò", "zuò", "de", "sān", "jiàn", "shì", "。"], "注意食物喜好和原因。": ["zhù", "yì", "shí", "wù", "xǐ", "hào", "hé", "yuán", "yīn", "。"], "注意咖啡的描述和饮用习惯。": ["zhù", "yì", "kā", "fēi", "de", "miáo", "shù", "hé", "yǐn", "yòng", "xí", "guàn", "。"], "找出点菜时能用的句子。": ["zhǎo", "chū", "diǎn", "cài", "shí", "néng", "yòng", "de", "jù", "zi", "。"], "注意花钱和存钱的看法。": ["zhù", "yì", "huā", "qián", "hé", "cún", "qián", "de", "kàn", "fǎ", "。"], "找出两种购物方式的优点。": ["zhǎo", "chū", "liǎng", "zhǒng", "gòu", "wù", "fāng", "shì", "de", "yōu", "diǎn", "。"], "了解食材和做饭计划。": ["liǎo", "jiě", "shí", "cái", "hé", "zuò", "fàn", "jì", "huà", "。"], "听听他们后悔的事情。": ["tīng", "tīng", "tā", "men", "hòu", "huǐ", "de", "shì", "qíng", "。"], "找一句符合你学习经历的话。": ["zhǎo", "yī", "jù", "fú", "hé", "nǐ", "xué", "xí", "jīng", "lì", "de", "huà", "。"], "注意选择工作的原因。": ["zhù", "yì", "xuǎn", "zé", "gōng", "zuò", "de", "yuán", "yīn", "。"], "比较他们的习惯。": ["bǐ", "jiào", "tā", "men", "de", "xí", "guàn", "。"], "找出对话中的三个习惯。": ["zhǎo", "chū", "duì", "huà", "zhōng", "de", "sān", "gè", "xí", "guàn", "。"], "找出在大连能用的天气表达。": ["zhǎo", "chū", "zài", "dà", "lián", "néng", "yòng", "de", "tiān", "qì", "biǎo", "dá", "。"], "听听什么让他们感到尴尬。": ["tīng", "tīng", "shén", "me", "ràng", "tā", "men", "gǎn", "dào", "gān", "gà", "。"], "听听他们如何描述彼此的关系。": ["tīng", "tīng", "tā", "men", "rú", "hé", "miáo", "shù", "bǐ", "cǐ", "de", "guān", "xì", "。"], "找出生日计划和活动。": ["zhǎo", "chū", "shēng", "rì", "jì", "huà", "hé", "huó", "dòng", "。"], "听懂购物时发生的误会。": ["tīng", "dǒng", "gòu", "wù", "shí", "fā", "shēng", "de", "wù", "huì", "。"], "注意旅行地点和计划。": ["zhù", "yì", "lǚ", "xíng", "dì", "diǎn", "hé", "jì", "huà", "。"], "用对话中的词描述一种动物。": ["yòng", "duì", "huà", "zhōng", "de", "cí", "miáo", "shù", "yī", "zhǒng", "dòng", "wù", "。"], "HSK 3 练习包含简单复习和 HSK 3–4 挑战内容。懒人中文采用自己的难度分级。": ["HSK 3 ", "liàn", "xí", "bāo", "hán", "jiǎn", "dān", "fù", "xí", "hé", " HSK 3–4 ", "tiǎo", "zhàn", "nèi", "róng", "。", "lǎn", "rén", "zhōng", "wén", "cǎi", "yòng", "zì", "jǐ", "de", "nán", "dù", "fēn", "jí", "。"]};
const chineseCharSyllables={"第": "dì", "天": "tiān", "七": "qī", "已": "yǐ", "听": "tīng", "还": "hái", "剩": "shèng"};
const chineseLabels={"Listen. Notice. Speak.": ["听一听，想一想，说一说。", "Tīng yi tīng, xiǎng yi xiǎng, shuō yi shuō."], "中文 · HSK 3 · Your evening listening room": ["中文 · HSK 3 · 晚间听力室", "Zhōngwén · HSK 3 · wǎnjiān tīnglì shì"], "Daily life": ["日常生活", "Rìcháng shēnghuó"], "Food and drinks": ["饮食", "Yǐnshí"], "Shopping and money": ["购物与金钱", "Gòuwù yǔ jīnqián"], "Learning and goals": ["学习与目标", "Xuéxí yǔ mùbiāo"], "Habits and wellbeing": ["习惯与健康", "Xíguàn yǔ jiànkāng"], "People and relationships": ["人际关系", "Rénjì guānxi"], "Getting out and exploring": ["出门探索", "Chūmén tànsuǒ"], "What did I do yesterday?": ["我昨天做了什么？", "Wǒ zuótiān zuò le shénme?"], "Talk About Daily Routine": ["聊聊日常生活", "Liáoliao rìcháng shēnghuó"], "My Weekend": ["我的周末", "Wǒ de zhōumò"], "What I like and dislike": ["我喜欢和不喜欢的东西", "Wǒ xǐhuan hé bù xǐhuan de dōngxi"], "Everything about coffee in Chinese": ["用中文聊咖啡", "Yòng Zhōngwén liáo kāfēi"], "Your Chinese Restaurant Survival Guide": ["中餐馆点菜指南", "Zhōngcānguǎn diǎncài zhǐnán"], "Are you stingy?": ["你小气吗？", "Nǐ xiǎoqì ma?"], "Online Shopping vs In-Store?": ["网上购物还是去商店？", "Wǎngshàng gòuwù háishi qù shāngdiàn?"], "Shopping & Cooking Together": ["一起买菜做饭", "Yìqǐ mǎi cài zuò fàn"], "Our silly regrets!": ["那些傻傻的遗憾", "Nàxiē shǎshǎ de yíhàn"], "I Understand Chinese… But I Can’t Speak It": ["我听得懂中文，却说不出来", "Wǒ tīng de dǒng Zhōngwén, què shuō bu chūlái"], "My Ideal Job": ["我理想的工作", "Wǒ lǐxiǎng de gōngzuò"], "Is Napping a Bad Habit?": ["午睡是坏习惯吗？", "Wǔshuì shì huài xíguàn ma?"], "Healthy Habits": ["健康的习惯", "Jiànkāng de xíguàn"], "Talking About the Weather": ["聊聊天气", "Liáoliao tiānqì"], "Awkwardness in China": ["在中国的尴尬经历", "Zài Zhōngguó de gāngà jīnglì"], "Do we hate each other?": ["我们讨厌彼此吗？", "Wǒmen tǎoyàn bǐcǐ ma?"], "Her Birthday": ["她的生日", "Tā de shēngrì"], "The bok choi story": ["小白菜的故事", "Xiǎo báicài de gùshi"], "Traveling to Xi’an": ["去西安旅行", "Qù Xī’ān lǚxíng"], "What animals do you like?": ["你喜欢什么动物？", "Nǐ xǐhuan shénme dòngwù?"], "NOW LISTENING": ["正在听", "Zhèngzài tīng"], "Up next": ["接下来", "Jiē xiàlái"], "Choose a video to bring it into focus.": ["选择下一个视频", "Xuǎnzé xià yí ge shìpín"], "▶ Play": ["▶ 播放", "▶ Bōfàng"], "↖ Listen next": ["↖ 接着听", "↖ Jiēzhe tīng"], "Continue listening": ["继续听", "Jìxù tīng"], "Listen again": ["再听一次", "Zài tīng yí cì"], "Save": ["收藏", "Shōucáng"], "Remove from saved": ["取消收藏", "Qǔxiāo shōucáng"], "Mark watched": ["标记为已看", "Biāojì wéi yǐ kàn"], "★ Watched": ["★ 已看完", "★ Yǐ kàn wán"], "✓ Watched": ["✓ 已看完", "✓ Yǐ kàn wán"], "YOUR PROGRESS": ["观看进度", "Guānkàn jìndù"], "READY WHEN YOU ARE": ["准备好就开始", "Zhǔnbèi hǎo jiù kāishǐ"], "COMPLETED": ["已完成", "Yǐ wánchéng"], "Start your next listen": ["开始听吧", "Kāishǐ tīng ba"], "Nicely done": ["真棒", "Zhēn bàng"], "EVENING LISTENING": ["晚间听力", "Wǎnjiān tīnglì"], "Daily · China time": ["每天 · 中国时间", "Měitiān · Zhōngguó shíjiān"], "About the listening levels": ["听力难度说明", "Tīnglì nándù shuōmíng"], "Low intermediate": ["中级入门", "Zhōngjí rùmén"], "HSK 3–4 · stretch": ["HSK 3–4 · 挑战", "HSK 3–4 · tiǎozhàn"], "Beginner · review": ["初级 · 复习", "Chūjí · fùxí"], "Beginner": ["初级", "Chūjí"], "Lazy Chinese": ["懒人中文", "Lǎnrén Zhōngwén"], "Chinese Podcast For Learning": ["中文学习播客", "Zhōngwén xuéxí bōkè"], "Chinese Daily Podcast": ["每日中文播客", "Měirì Zhōngwén bōkè"], "Andy and Sarah Mandarin": ["安迪和莎拉中文", "Āndí hé Shālā Zhōngwén"], "Slow Mandarin": ["慢速中文", "Mànsù Zhōngwén"], "Chloe Chinese Class": ["克洛伊中文课", "Kèluòyī Zhōngwén kè"], "⚙ Customize playlist": ["⚙ 听力设置", "⚙ Tīnglì shèzhì"], "Your listening ritual": ["你的听力习惯", "Nǐ de tīnglì xíguàn"], "Close settings": ["关闭设置", "Guānbì shèzhì"], "Daily video limit": ["每天的视频数量", "Měitiān de shìpín shùliàng"], "Resume videos where I stopped": ["从上次的位置继续", "Cóng shàng cì de wèizhi jìxù"], "In-app study reminder": ["应用内学习提醒", "Yìngyòng nèi xuéxí tíxǐng"], "Start · China time": ["开始 · 中国时间", "Kāishǐ · Zhōngguó shíjiān"], "End · China time": ["结束 · 中国时间", "Jiéshù · Zhōngguó shíjiān"], "Save preferences": ["保存设置", "Bǎocún shèzhì"], "Set your evening session and listening pace.": ["安排晚间学习时间和听力节奏。", "Ānpái wǎnjiān xuéxí shíjiān hé tīnglì jiézòu."], "In-app reminders require an open tab. Desktop reminders are configured separately.": ["应用内提醒需要打开网页。桌面提醒需单独设置。", "Yìngyòng nèi tíxǐng xūyào dǎkāi wǎngyè. Zhuōmiàn tíxǐng xū dāndú shèzhì."], "Original video ↗": ["原视频 ↗", "Yuán shìpín ↗"], "Close": ["关闭", "Guānbì"], "Notes": ["笔记", "Bǐjì"], "Listen for the order of activities and time expressions.": ["注意活动的顺序和时间表达。", "Zhùyì huódòng de shùnxù hé shíjiān biǎodá."], "Follow a day from morning to night.": ["从早到晚了解一天的生活。", "Cóng zǎo dào wǎn liǎojiě yì tiān de shēnghuó."], "Name three things the speakers do over the weekend.": ["说出他们周末做的三件事。", "Shuō chū tāmen zhōumò zuò de sān jiàn shì."], "Listen for food preferences and the reasons given.": ["注意食物喜好和原因。", "Zhùyì shíwù xǐhào hé yuányīn."], "Listen for ways to describe coffee and drinking habits.": ["注意咖啡的描述和饮用习惯。", "Zhùyì kāfēi de miáoshù hé yǐnyòng xíguàn."], "Pick out phrases you could use when ordering a meal.": ["找出点菜时能用的句子。", "Zhǎo chū diǎncài shí néng yòng de jùzi."], "Listen for opinions about spending and saving.": ["注意花钱和存钱的看法。", "Zhùyì huā qián hé cún qián de kànfǎ."], "Find one advantage of each way of shopping.": ["找出两种购物方式的优点。", "Zhǎo chū liǎng zhǒng gòuwù fāngshì de yōudiǎn."], "Follow the ingredients and the plan for cooking.": ["了解食材和做饭计划。", "Liǎojiě shícái hé zuò fàn jìhuà."], "Listen for what the speakers wish they had done differently.": ["听听他们后悔的事情。", "Tīngting tāmen hòuhuǐ de shìqing."], "Find one sentence that describes your own learning experience.": ["找一句符合你学习经历的话。", "Zhǎo yí jù fúhé nǐ xuéxí jīnglì de huà."], "Listen for the reasons behind each job preference.": ["注意选择工作的原因。", "Zhùyì xuǎnzé gōngzuò de yuányīn."], "Compare the habits discussed by the speakers.": ["比较他们的习惯。", "Bǐjiào tāmen de xíguàn."], "Find three habits mentioned in the conversation.": ["找出对话中的三个习惯。", "Zhǎo chū duìhuà zhōng de sān ge xíguàn."], "Listen for weather descriptions you can use in Dalian.": ["找出在大连能用的天气表达。", "Zhǎo chū zài Dàlián néng yòng de tiānqì biǎodá."], "Listen for what made each situation awkward.": ["听听什么让他们感到尴尬。", "Tīngting shénme ràng tāmen gǎndào gāngà."], "Follow how the speakers describe their relationship.": ["听听他们如何描述彼此的关系。", "Tīngting tāmen rúhé miáoshù bǐcǐ de guānxi."], "Identify the plans and the birthday activities.": ["找出生日计划和活动。", "Zhǎo chū shēngrì jìhuà hé huódòng."], "Follow the misunderstanding during a shopping trip.": ["听懂购物时发生的误会。", "Tīng dǒng gòuwù shí fāshēng de wùhuì."], "Listen for places visited and travel plans.": ["注意旅行地点和计划。", "Zhùyì lǚxíng dìdiǎn hé jìhuà."], "Describe one animal using words from the conversation.": ["用对话中的词描述一种动物。", "Yòng duìhuà zhōng de cí miáoshù yì zhǒng dòngwù."], "HSK 3 practice with easier review and clearly labeled HSK 3–4 stretch episodes. Lazy Chinese uses its own level labels.": ["HSK 3 练习包含简单复习和 HSK 3–4 挑战内容。懒人中文采用自己的难度分级。", "HSK 3 liànxí bāohán jiǎndān fùxí hé HSK 3–4 tiǎozhàn nèiróng. Lǎnrén Zhōngwén cǎiyòng zìjǐ de nándù fēnjí."]};
chineseLabels['＋ Today']=['＋ 今日计划','＋ Jīnrì jìhuà'];
chineseLabels['✓ In today’s plan']=['✓ 已加入计划','✓ Yǐ jiārù jìhuà'];
chineseSyllables['＋ 今日计划']=['＋ ','jīn','rì','jì','huà'];
chineseSyllables['✓ 已加入计划']=['✓ ','yǐ','jiā','rù','jì','huà'];
chineseLabels['My notes']=['我的笔记','Wǒ de bǐjì'];
chineseLabels['Video notes']=['视频笔记','Shìpín bǐjì'];
chineseLabels['Words, phrases, and ideas from this video.']=['记录生词、短语和想法。','Jìlù shēngcí, duǎnyǔ hé xiǎngfǎ.'];
chineseLabels['Saved on this browser']=['已保存在此浏览器','Yǐ bǎocún zài cǐ liúlǎnqì'];
chineseLabels['Notes save automatically on this browser']=['笔记自动保存在此浏览器','Bǐjì zìdòng bǎocún zài cǐ liúlǎnqì'];
chineseSyllables['我的笔记']=['wǒ','de','bǐ','jì'];
chineseSyllables['视频笔记']=['shì','pín','bǐ','jì'];
chineseSyllables['记录生词、短语和想法。']=['jì','lù','shēng','cí','、','duǎn','yǔ','hé','xiǎng','fǎ','。'];
chineseSyllables['已保存在此浏览器']=['yǐ','bǎo','cún','zài','cǐ','liú','lǎn','qì'];
chineseSyllables['笔记自动保存在此浏览器']=['bǐ','jì','zì','dòng','bǎo','cún','zài','cǐ','liú','lǎn','qì'];
const chineseLabelIndex=new Map(Object.entries(chineseLabels).map(([key,value])=>[key.toLowerCase(),value]));
const approvedAISources = [{"name": "Matt Wolfe", "handle": "mreflow"}, {"name": "Matthew Berman", "handle": "matthew_berman"}, {"name": "AI Search", "handle": "theAIsearch"}, {"name": "AI Engineer", "handle": "aiDotEngineer"}, {"name": "Peter Yang", "handle": "PeterYangYT"}, {"name": "Yeyu Lab", "handle": "yeyulab"}, {"name": "Tim Carambat", "handle": "TimCarambat"}, {"name": "AI Jason", "handle": "AIJasonZ"}, {"name": "Cole Medin", "handle": "ColeMedin"}];
import { mountScene } from './scene.js';

/* planner bundle start */
function localDay(now=new Date()){
 return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}
function nextDay(day){const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+1);return date.toISOString().slice(0,10)}
const DAY_PARTS=[
 {id:'morning',name:'Morning',start:'7 AM',end:'12 PM',minutes:300,color:'#e8c99c',number:'01'},
 {id:'afternoon',name:'Afternoon',start:'12 PM',end:'6 PM',minutes:360,color:'#99d5c8',number:'02'},
 {id:'evening',name:'Evening',start:'6 PM',end:'9 PM',minutes:180,color:'#bcb8ef',number:'03'}
];
function currentPart(now=new Date()){const hour=Number(new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',hour:'numeric',hourCycle:'h23'}).format(now));return hour>=7&&hour<12?'morning':hour>=12&&hour<18?'afternoon':hour>=18&&hour<21?'evening':null}
function taskPart(task){if(/^([01]\d|2[0-3]):[0-5]\d$/.test(task.startTime||'')){const h=Number(task.startTime.slice(0,2));return h<12?'morning':h<18?'afternoon':'evening'}return DAY_PARTS.some(p=>p.id===task.part)?task.part:task.group==='chinese'?'evening':task.group&&task.group!=='systems'?'afternoon':'morning'}
function deadlineState(task,now=new Date()){
 if(!task.dueDate)return null;
 const at=Date.parse(task.dueDate+'T'+(task.dueTime?task.dueTime+':00':'23:59:59.999')+'+08:00');if(!Number.isFinite(at))return null;
 const day=localDay(now),overdue=now.getTime()>at;
 const dateLabel=task.dueDate===day?'Today':task.dueDate===nextDay(day)?'Tomorrow':new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',month:'short',day:'numeric',...(task.dueDate.slice(0,4)!==day.slice(0,4)?{year:'numeric'}:{})}).format(new Date(at));
 const time=task.dueTime?new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(at)):'';
 return {at,tone:overdue?'overdue':task.dueDate===day?'today':'upcoming',label:(overdue?'Overdue · ':'')+dateLabel+(time?' · '+time:'')};
}
// Day records never borrow a completion from another date or a global watched flag.
function scheduledTasks(tasks,date){return tasks.filter(t=>t.date===date&&!t.archived&&!t.milestone&&!t.template&&!t.reminderOnly&&!t.playlistOnly)}
function shiftDay(day,amount){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+amount);return d.toISOString().slice(0,10)}
function taskComplete(task){return task.kind==='water'?task.count>=task.target:!!task.done}
function taskChange(task,previous,now=new Date()){
 const changed={...task,history:[...(previous?.history||[])]};
 if(previous&&!previous.template&&!task.template&&previous.date!==task.date)changed.history.push({date:previous.date,part:taskPart(previous),title:previous.title,done:taskComplete(previous),minutes:previous.minutes,kind:previous.kind||'task',percent:previous.savedPercent||0,outcome:'moved',to:task.date,at:now.toISOString()});
 if(task.done&&!previous?.done)changed.completedAt=now.toISOString();else if(task.done&&previous?.completedAt)changed.completedAt=previous.completedAt;else delete changed.completedAt;
 return changed;
}
function dayReview(tasks,date){
 const scheduled=scheduledTasks(tasks,date),done=scheduled.filter(taskComplete).length;
 const departures=tasks.filter(t=>!t.template&&t.date!==date).flatMap(t=>(t.history||[]).filter(h=>h.date===date).slice(-1).map(h=>({...h,id:t.id})));
 const removed=tasks.filter(t=>t.date===date&&t.archived&&!t.milestone&&!t.template);
 return {tasks:scheduled,done,count:scheduled.length,percent:scheduled.length?Math.round(done/scheduled.length*100):null,departures,removed,water:scheduled.filter(t=>t.kind==='water').reduce((n,t)=>n+t.count,0),training:scheduled.filter(t=>t.kind==='training'&&taskComplete(t)).length,meals:scheduled.filter(t=>t.kind==='meal'&&taskComplete(t)).length};
}
function remainingVideo(video,progress={},watched={}){
 const p=progress[video.id]||{},duration=Number(p.duration)||Number(video.duration)||0;
 const position=Math.max(0,Number(p.position)||0);
 return {done:!!watched[video.id],seconds:watched[video.id]?0:Math.max(0,duration-position),known:duration>0,percent:watched[video.id]?100:duration?Math.min(99,Math.floor(position/duration*100)):0};
}
function planSummary(tasks,progress,watched){
 let remaining=0,unknown=0,done=0,total=0;
 for(const t of tasks){const r=t.video?remainingVideo(t.video,progress,t.done?{...watched,[t.video.id]:true}:watched):{done:t.done,seconds:t.done?0:t.minutes*60,known:true};total+=t.video?(Number(progress[t.video.id]?.duration)||Number(t.video.duration)||t.minutes*60):t.minutes*60;if(r.done)done++;else {remaining+=r.known?r.seconds:t.minutes*60;if(!r.known)unknown++}}
 return {remaining:Math.ceil(remaining/60),total:Math.ceil(total/60),unknown,done,count:tasks.length};
}
function candidatePlan(model,chineseDay,watched,progress){
 const picks=[];const add=(group,videos)=>{for(const video of videos||[])if(video?.id&&/^[\w-]{11}$/.test(video.id)&&!picks.some(p=>p.video.id===video.id))picks.push({group,video})};
 add('ai',model.aiRss?.videos||model.daily?.ai);
 add('chinese',model.chineseWeek?.days.find(d=>d.day===chineseDay)?.videos?.slice(0,3));
 const c=model.systemsLibrary?.collections?.find(c=>c.id==='architecture');const core=c?.learningSequence?.filter(s=>!s.optional)||[];
 const next=core.find(s=>!watched[s.videoId]&&progress[s.videoId]?.position>0)||core.find(s=>!watched[s.videoId]);
 if(next)add('systems',model.systemsLibrary.videos.filter(v=>v.id===next.videoId));return picks;
}
function validPlannedVideo(video,group){
 if(!video||typeof video.title!=='string'||video.title.length>300||!['discover','ai','agents','stack','systems','chinese','linux','sprindi'].includes(group))return false;
 if(!video.url)return /^[\w-]{11}$/.test(video.id||'');
 if(typeof video.id!=='string'||!video.id.startsWith(group+'/'))return false;
 const file=video.id.slice(group.length+1);return file.length>0&&file.length<=240&&!/[\\/\x00-\x1f]/.test(file)&&/\.(mp4|webm|m4v)$/i.test(file)&&video.url==='/media/'+group+'/'+encodeURIComponent(file);
}
function playlistCatalog(model={}){
 const result=[],seen=new Set();const add=(group,videos)=>{for(const video of videos||[]){const key=group+':'+video?.id;if(['ai','stack','systems','chinese'].includes(group)&&!seen.has(key)&&validPlannedVideo(video,group)&&!(group==='ai'&&model.aiRss?.banned?.some(b=>b.id===video.id))){seen.add(key);result.push({group,video});}}};
 for(const group of ['discover','ai','agents','stack','systems','chinese','linux','sprindi'])add(group,Array.isArray(model.daily?.[group])?model.daily[group]:[]);
 add('ai',[...(model.aiRss?.videos||[]),...(model.aiRss?.queue||[]),...(model.aiRss?.finished||[])].filter(v=>!model.aiRss?.banned?.some(b=>b.id===v.id)));
 for(const [group,key] of [['agents','agents'],['stack','stack'],['systems','systems']])add(group,[...(model[key]?.videos||[]),...(model[key]?.queue||[])]);
 for(const day of model.chineseWeek?.days||[])add('chinese',day.videos);
 add('systems',model.systemsLibrary?.videos);for(const group of model.sprindi?.groups||[])add('sprindi',group.videos);
 for(const video of model.local||[])add(video.group,[video]);return result;
}
function defaultTaskReminder(dueDate,dueTime,now=new Date()){
 if(!dueDate)return '';const due=deadlineState({dueDate,dueTime},now);if(!due)return '';
 let at=dueTime?due.at-15*60000:Date.parse(dueDate+'T09:00:00+08:00');if(at<now.getTime())at=due.at>=now.getTime()?Math.min(due.at,now.getTime()+15*60000):due.at;
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(at)).replace(' ','T');
}
function learningVideoTasks(tasks,videos,{date,group,part,source=''},makeId=()=>crypto.randomUUID()){
 if(!['chinese','systems','stack','ai'].includes(group))return [];
 const planned=new Set(tasks.filter(t=>!t.template&&!t.archived&&t.date===date&&t.video).map(t=>t.video.id));
 return (videos||[]).flatMap(video=>{
  if(!validPlannedVideo(video,group)||planned.has(video.id))return [];
  planned.add(video.id);
  return [{id:makeId(),title:video.displayTitle||video.title,date,part:part|| (group==='chinese'?'evening':'morning'),kind:'task',group,sticker:group==='chinese'?'chinese':group==='ai'?'ai':'engineering',video:{...video,group},notes:source,minutes:Math.min(720,Math.max(1,Math.ceil(Number(video.duration)/60)||15)),done:false,archived:false}];
 });
}
function reminderKey(task){return task.id+':'+task.remindAt}
function reminderTimestamp(task){return task.remindAt?Date.parse(task.remindAt+':00+08:00'):NaN}
function dueTaskReminders(tasks,now=new Date()){
 const day=localDay(now),weekday=new Date(day+'T12:00:00Z').getUTCDay();
 return tasks.filter(t=>!t.template&&!t.archived&&!taskComplete(t)).flatMap(t=>{
  const events=[];
  if(t.remindAt){if(!t.repeatDays?.length)events.push(t);else if(t.repeatDays.includes(weekday)&&day>=t.remindAt.slice(0,10))events.push({...t,remindAt:day+'T'+t.remindAt.slice(11)});}
  if(t.notifyAtStart&&t.startTime&&!t.reminderOnly)events.push({...t,remindAt:t.date+'T'+t.startTime});
  return events;
 }).filter(t=>Number.isFinite(reminderTimestamp(t))&&reminderTimestamp(t)<=now.getTime()&&now.getTime()-reminderTimestamp(t)<86400000).sort((a,b)=>reminderTimestamp(a)-reminderTimestamp(b));
}
function taskTimeSummary(tasks,budget=120){
 const planned=tasks.reduce((n,t)=>n+t.minutes,0),timed=tasks.filter(t=>t.startTime).map(t=>{const [h,m]=t.startTime.split(':').map(Number);return {id:t.id,start:h*60+m,end:h*60+m+t.minutes};}).sort((a,b)=>a.start-b.start);
 const conflicts=new Set();for(let i=0;i<timed.length;i++)for(let j=i+1;j<timed.length&&timed[j].start<timed[i].end;j++){conflicts.add(timed[i].id);conflicts.add(timed[j].id);}
 return {planned,free:Math.max(0,budget-planned),over:Math.max(0,planned-budget),conflicts:[...conflicts],untimed:tasks.filter(t=>!t.startTime).length};
}

function reusableTask(task,id=crypto.randomUUID()){
 const copy=structuredClone(task);for(const key of ['revision','operationId','updatedAt','completedAt','dueDate','dueTime','remindAt','history','savedPercent','deferredFrom','sourceTemplate'])delete copy[key];
 copy.id=id;copy.template=true;copy.done=false;copy.archived=false;copy.milestone=false;
 if(copy.kind==='water')copy.count=0;
 if(copy.training)for(const exercise of copy.training.exercises||[])for(const set of exercise.sets||[]){set.done=false;set.actual='';}
 if(copy.meal)for(const food of copy.meal.items||[]){food.done=false;food.actual='';}
 return copy;
}
function instantiateTask(template,date,part=taskPart(template),id=crypto.randomUUID()){
 const copy=reusableTask(template,id);copy.template=false;copy.date=date;copy.part=part;copy.sourceTemplate=template.id;return copy;
}
function trainingSummary(task){const exercises=task.training?.exercises||[],sets=exercises.flatMap(e=>e.sets||[]);return {exercises:exercises.length,sets:sets.length,done:sets.filter(s=>s.done).length}}
function mealSummary(task){const items=task.meal?.items||[];return {items:items.length,eaten:items.filter(i=>i.done).length,energy:items.reduce((n,i)=>n+(Number(i.energy)||0),0),protein:items.reduce((n,i)=>n+(Number(i.protein)||0),0),energyKnown:items.filter(i=>i.energy!==''&&i.energy!==undefined).length,proteinKnown:items.filter(i=>i.protein!==''&&i.protein!==undefined).length}}
function createTaskClient({read,write,onChange}){
 let state=read('planner-state');if(!Array.isArray(state.tasks))state={tasks:[],settings:{budget:120},settingsRevision:0};
 let pending=read('planner-pending');if(!Array.isArray(pending))pending=[];
 let running=false,status='Connecting plan…',conflict=false;
 const publish=()=>{write('planner-state',state);write('planner-pending',pending);onChange?.()};
 function merge(remote){const settings=state.settings,settingsRevision=state.settingsRevision;const localIds=new Set(pending.map(x=>x.task?.id));state={...remote,tasks:[...remote.tasks.filter(t=>!localIds.has(t.id)),...state.tasks.filter(t=>localIds.has(t.id))]};if(pending.some(op=>op.op==='settings')){state.settings=settings;state.settingsRevision=settingsRevision;}}
 async function sync(){
  if(running)return;running=true;let success=false;
  try{
   const preflight=await fetch('/api/tasks',{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!preflight.ok)throw Error();const initial=await preflight.json();
   if((initial.schemaVersion||1)<4&&pending.some(op=>op.task)){status='Saved on this device · restart the server to sync your updated planner';publish();return;}
   merge(initial);
   const blocked=new Set();
   for(const op of [...pending]){
    const key=op.task?.id||'settings';if(blocked.has(key))continue;
    const response=await fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(op),signal:AbortSignal.timeout(10000)});
    if(!response.ok){if(response.status===410){pending=pending.filter(p=>p.task?.id!==op.task?.id);state.tasks=state.tasks.filter(t=>t.id!==op.task?.id);continue;}if(response.status===409){blocked.add(key);conflict=true;status='A task changed elsewhere. Your edit is kept on this device; review it before retrying.';publish();continue}throw Error(await response.text()||'Tasks could not sync')}
    const remote=await response.json();pending=pending.filter(p=>p.operationId!==op.operationId);merge(remote);
   }
   const response=await fetch('/api/tasks',{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error();merge(await response.json());conflict=blocked.size>0;status=conflict?'Other changes saved · a task has competing edits to review.':'Plan saved on this phone';success=!conflict;
  }catch(error){status='Could not finish saving on this phone · keep LifePilot open and export a backup'+(error.message&&error.message!=='Failed to fetch'?' · '+error.message:'');}finally{running=false;publish();if(success&&pending.length)queueMicrotask(sync)}
 }
 function save(task){if(!canPlanTask(state.tasks,task)){status='Four tasks is the daily limit. Delete or move a task first.';publish();return false;}const previous=state.tasks.find(t=>t.id===task.id)||state.chineseSessions?.[task.id],revision=previous?.revision||0;task=taskChange(task,previous);const op={op:'upsert',task:{...task,history:undefined,revision:undefined},revision,operationId:crypto.randomUUID()};const old=pending.findLast(p=>p.task?.id===task.id);if(old&&!running&&old.task.date===task.date&&old.task.done===task.done&&old.task.archived===task.archived){op.revision=old.revision;pending=pending.filter(p=>p.operationId!==old.operationId)}state.tasks=state.tasks.filter(t=>t.id!==task.id);state.tasks.push({...task,revision:op.revision+1});pending.push(op);status='Saving plan…';publish();void sync();}
 async function budget(value){if(!Number.isInteger(value)||value<15||value>720)throw Error('Choose 15–720 minutes');let revision=state.settingsRevision;const previous=pending.find(op=>op.op==='settings');if(previous&&!running){revision=previous.revision;pending=pending.filter(op=>op.op!=='settings')}pending.push({op:'settings',budget:value,revision,operationId:crypto.randomUUID()});state.settings={budget:value};state.settingsRevision=revision+1;status='Saving plan…';publish();void sync();}

 async function resolve(strategy){const r=await fetch('/api/tasks',{cache:'no-store'});if(!r.ok)throw Error('Could not read phone storage');const remote=await r.json();if(strategy==='pc'){pending=[];state=remote}else{const revisions=new Map();for(const op of pending){const key=op.task?.id||'settings';const revision=revisions.get(key)??(op.op==='settings'?remote.settingsRevision:(remote.tasks.find(t=>t.id===op.task.id)?.revision||0));op.revision=revision;revisions.set(key,revision+1);op.operationId=crypto.randomUUID();const local=state.tasks.find(t=>t.id===op.task?.id);if(local)local.revision=revision+1;}}conflict=false;publish();await sync();}
 return {resolve,get conflict(){return conflict},get state(){return state},get status(){return status},get pending(){return pending.length},save,sync,budget};
}

// Course days unlock in order; dates and archived tasks never count as completion.
function chineseDayLimit(tasks,month,count=31){
 if(tasks.some(t=>t.chineseDay&&t.chineseMonth<month&&!t.done))return 0;
 for(let day=1;day<=count;day++)if(!tasks.some(t=>t.chineseMonth===month&&t.chineseDay===day&&t.done))return day;
 return count;
}

function orderedTasks(tasks){return [...tasks].sort((a,b)=>(a.sortOrder??Number.MAX_SAFE_INTEGER)-(b.sortOrder??Number.MAX_SAFE_INTEGER)||(a.startTime||'99:99').localeCompare(b.startTime||'99:99'));}
function taskReorder(tasks,id,targetId){
 const from=tasks.find(t=>t.id===id),target=tasks.find(t=>t.id===targetId);
 if(!from||!target||from.date!==target.date||taskPart(from)!==taskPart(target)||from.done||target.done)return null;
 const group=orderedTasks(scheduledTasks(tasks,from.date).filter(t=>!t.done&&taskPart(t)===taskPart(from)));
 const ids=group.map(t=>t.id),index=ids.indexOf(targetId);ids.splice(ids.indexOf(id),1);ids.splice(index,0,id);
 return {op:'reorder',date:from.date,part:taskPart(from),ids,revisions:Object.fromEntries(group.map(t=>[t.id,t.revision||0]))};
}

function timeRangeMinutes(start,end){
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(start||'')||!/^([01]\d|2[0-3]):[0-5]\d$/.test(end||''))return null;
 const clock=t=>Number(t.slice(0,2))*60+Number(t.slice(3));const minutes=clock(end)-clock(start);return minutes>0&&minutes<=720?minutes:null;
}
function canPlanTask(tasks,task){
 if(task.template||task.archived||task.milestone||task.reminderOnly||task.playlistOnly)return true;
 return scheduledTasks(tasks,task.date).some(t=>t.id===task.id)||scheduledTasks(tasks,task.date).length<4;
}
function courseTasks(state){return [...state.tasks,...Object.values(state.chineseSessions||{}).filter(x=>!state.tasks.some(t=>t.id===x.id))];}

/* planner bundle end */
/* youtube client start */
function youtubeClientParams(input={}){return {q:String(input.q||'').trim().replace(/\s+/g,' '),duration:input.duration||'medium',order:input.order||'relevance',published:input.published||'any',language:input.language||'',channel:input.channel||''};}
function createYouTubeSearchClient({fetcher=fetch,onChange=()=>{}}={}){
 let state={loading:false,error:null,data:null,params:youtubeClientParams(),pageIndex:0,tokens:['']},sequence=0,controller;
 const publish=()=>onChange();
 async function request(params,index,tokens){
  controller?.abort();controller=new AbortController();const requestId=++sequence;state={...state,loading:true,error:null};publish();
  try{const p=youtubeClientParams(params);if(p.q.length<2||p.q.length>160)throw {code:'BAD_QUERY',message:'Enter between 2 and 160 characters.'};const query=new URLSearchParams({...p,page:tokens[index]||''});const response=await fetcher('/api/youtube/search?'+query,{signal:controller.signal});let data;try{data=await response.json();}catch{throw {code:'UNAVAILABLE',message:'YouTube search is temporarily unavailable. Please try again.'};}if(!response.ok)throw data.error||{code:'UNAVAILABLE',message:'YouTube search is temporarily unavailable. Please try again.'};if(!Array.isArray(data.videos))throw {code:'UNAVAILABLE',message:'The results could not be read. Please try again.'};if(requestId!==sequence)return;
   state={loading:false,error:null,data,params:p,pageIndex:index,tokens:[...tokens.slice(0,index+1),...(data.nextPageToken?[data.nextPageToken]:[])]};
  }catch(error){if(requestId!==sequence)return;state={...state,loading:false,error:{code:error.code||'NETWORK',message:typeof error.message==='string'&&!/https?:\/\//.test(error.message)?error.message:'YouTube could not be reached. Please try again.'}};}finally{if(requestId===sequence)publish();}
 }
 return {get state(){return structuredClone(state)},search:params=>request(params,0,['']),next:()=>!state.loading&&state.data?.nextPageToken?request(state.params,state.pageIndex+1,state.tokens):Promise.resolve(),previous:()=>!state.loading&&state.pageIndex?request(state.params,state.pageIndex-1,state.tokens):Promise.resolve(),cancel(){sequence++;controller?.abort();state={...state,loading:false};publish();}};
}
function youtubeMetadataExpired(video,now=Date.now()){return video?.source==='youtube-search'&&(!Number.isFinite(Date.parse(video.youtubeFetchedAt))||now-Date.parse(video.youtubeFetchedAt)>=30*86400000);}
function youtubeMetadataPlaceholder(video){return {id:video.id,title:'Saved YouTube video',creator:'',duration:0,description:'',publishedAt:'',channelId:'',source:'youtube-search',youtubeFetchedAt:video.youtubeFetchedAt||'',needsRefresh:true,...(video.group?{group:video.group}:{}),...(video.day?{day:video.day}:{})};}

/* youtube client end */


const sprindiPlaylist = {
  "title": "Sprindi · Launch and grow",
  "intro": "One video, one experiment for Sprindi. Follow the sequence at your own pace.",
  "groups": [
    {
      "title": "Positioning",
      "why": "Give learners a clear reason to choose Sprindi.",
      "videos": [
        {
          "id": "hdjlCLb9Hl8",
          "title": "How to nail your product positioning · April Dunford",
          "creator": "Lenny’s Podcast",
          "note": "Start at 12:17 for positioning, then 22:32 for the five-step process.",
          "task": "Write one sentence naming Sprindi’s audience, their speaking problem, and the result you promise."
        }
      ]
    },
    {
      "title": "Go-to-market",
      "why": "Find your first learners and test your launch message.",
      "videos": [
        {
          "id": "hyYCn_kAngI",
          "title": "How to Get Your First Customers",
          "creator": "Y Combinator",
          "note": "Practical early customer acquisition from Gustaf Alströmer.",
          "task": "List three places your target learners gather. Draft one personal invitation to a speaking session."
        },
        {
          "id": "3xU050kMbHM",
          "title": "How to Launch (Again and Again) · Kat Mañalac",
          "creator": "Y Combinator",
          "note": "Use small launches to learn how people respond.",
          "task": "Plan a pilot with five learners. Define what they will try and what feedback you will collect."
        }
      ]
    },
    {
      "title": "Website conversion",
      "why": "Help a visitor understand Sprindi and take the first step.",
      "videos": [
        {
          "id": "PGqX9fpweyc",
          "title": "How to Improve Conversion Rates · Kevin Hale",
          "creator": "Y Combinator",
          "note": "Landing-page clarity and the gap between what users know and need to know.",
          "task": "Sketch a landing page with one headline, a real example of the experience, and one primary action."
        }
      ]
    },
    {
      "title": "Growth and retention",
      "why": "Choose a channel and measure meaningful use.",
      "videos": [
        {
          "id": "6lY9CYIY4pQ",
          "title": "Growth for Startups · Gustaf Alströmer",
          "creator": "Y Combinator",
          "note": "Growth channels, product-market fit, and the metrics behind them.",
          "task": "Choose one acquisition experiment. Track invitations, first sessions, and people who return for another session."
        }
      ]
    },
    {
      "title": "Brand building",
      "why": "Make the promise and personality recognizable.",
      "videos": [
        {
          "id": "mJEWns2hyDs",
          "title": "The art of building legendary brands · Arielle Jackson",
          "creator": "Lenny’s Podcast",
          "note": "Start at 34:17 for brand development and 1:02:38 for brand personality.",
          "task": "Choose three traits for Sprindi’s voice. Write a welcome message, a session invitation, and a feedback message using them."
        }
      ]
    },
    {
      "title": "Natural AI conversations",
      "why": "Design an interaction learners feel comfortable using.",
      "videos": [
        {
          "id": "_4bORBm2aoo",
          "title": "Cathy Pearl on all things conversation design",
          "creator": "Voiceflow",
          "note": "Conversation-design foundations. The product examples predate modern LLM agents.",
          "task": "Write a short dialogue with a hesitant learner. Include a relevant follow-up, a gentle correction, and recovery from a misunderstanding. Test it aloud."
        }
      ]
    }
  ]
};

const sections = {
  home: ['Today', '⌂'],
  competitions: ['Competitions', '♜'],
  playlists: ['Playlists', '▦'],
  search: ['Video search', '⌕'],
  discover: ['Discover', '✦'],
  ai: ['Latest in AI', '◈'],
  agents: ['Latest Technology', '✧'],
  stack: ['Stack & Dev News', '⌁'],
  systems: ['Deep Concepts', '◇'],
  papers: ['Latest Papers', '▧'],
  chinese: ['Chinese · HSK 3', '文'],
  linux: ['Linux lessons', '⌘'],
  sprindi: ['Sprindi', '↗'],
  library: ['On this phone', '▤'],
  saved: ['Saved', '♡']
};
const removedSections = new Set(['discover', 'agents', 'sprindi', 'linux', 'papers', 'library']);
const categories = ['ai', 'stack', 'systems', 'chinese'];
const descriptions = {
  stack: 'Frameworks, developer tools, and the changing software stack.',
  papers: 'Recent research in agents and software systems.',
  agents: 'New agent tools, protocols, and technology releases.',
  systems: 'Think in products, architecture, and tradeoffs.',
  discover: 'One video worth taking a chance on.',
  ai: 'One recent AI development worth understanding.',
  chinese: 'A listening queue from the daily edition.',
  linux: 'Understand one Linux concept at a time.',
  sprindi: 'Position, launch, and grow your app.'
};





















/* competitions client start */
let competitionData=null,competitionLoading=false,competitionError='',competitionTab='open',competitionCategory='all',competitionQuery='',competitionFetchedAt=0;
const competitionCategories={video:'AI Video',build:'Websites & Apps',solve:'Problem Solving'};
async function loadCompetitions(){
 if(competitionLoading)return;competitionLoading=true;competitionError='';try{const r=await fetch('/api/competitions',{cache:'no-store'});if(!r.ok)throw Error();competitionData=await r.json();competitionFetchedAt=Date.now();}catch{competitionError='Could not load competitions. Your saved data stays on this phone.';}finally{competitionLoading=false;if(currentRoute()==='competitions')render();}
}
async function competitionAction(input){try{const r=await fetch('/api/competitions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});if(!r.ok)throw Error(await r.text());competitionData=await r.json();if(currentRoute()==='competitions')render();return true;}catch(error){youtubeToast(error.message||'Could not save. Please retry.');return false;}}
function competitionDate(value,options={}){return new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',month:'short',day:'numeric',year:'numeric',...options}).format(new Date(value));}
function competitionDeadline(c){if(c.deadlineAt)return competitionDate(c.deadlineAt,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+' · China time';if(c.deadlineDate)return competitionDate(c.deadlineDate+'T12:00:00Z')+' · closing hour unconfirmed';return 'Deadline needs verification';}
function competitionCountdown(c){const active=!['closed','results','cancelled','judging'].includes(c.status);if(!active)return {closed:'Closed',judging:'Judging / results pending',results:'Results announced',cancelled:'Cancelled'}[c.status]||c.status;if(c.startsAt&&Date.parse(c.startsAt)>Date.now()){const days=Math.ceil((Date.parse(c.startsAt)-Date.now())/86400000);return 'Starts in '+days+' day'+(days===1?'':'s');}if(c.deadlineAt){const hours=Math.floor((Date.parse(c.deadlineAt)-Date.now())/3600000);return hours<0?'Closed':hours<48?hours+' hours left':Math.ceil(hours/24)+' days left';}if(c.deadlineDate){const days=Math.round((Date.parse(c.deadlineDate+'T12:00:00+08:00')-Date.parse(localDay()+'T12:00:00+08:00'))/86400000);return days<0?'Check closing status':days===0?'Listed closing date: today':days+' days to listed date';}return 'Needs verification';}
function competitionLink(parent,label,url){const a=add(parent,'a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function renderCompetitions(parent){
 parent.classList.add('competition-page');const header=add(parent,'header',undefined,'cp-header'),copy=add(header,'div');add(copy,'p','FIND SOMETHING WORTH MAKING','cp-eyebrow');add(copy,'h1','Competitions');add(copy,'p','AI films, useful websites, and problems worth solving.','cp-subtitle');const tools=add(header,'div');button(tools,'Add a link',competitionAddLink).className='cp-primary';const calendar=add(tools,'a','Calendar');calendar.href='#';calendar.onclick=e=>{e.preventDefault();window.lifePilot.downloadCalendar();};calendar.setAttribute('download','lifepilot-competitions.ics');
 if(!competitionData){add(parent,'p',competitionError||'Loading your competition desk…','cp-notice');if(competitionError)button(parent,'Retry',loadCompetitions);else void loadCompetitions();return;}
 if(Date.now()-competitionFetchedAt>300000&&!competitionLoading)void loadCompetitions();
 const data=competitionData,tracked=c=>['interested','preparing','submitted'].includes(data.decisions[c.id]?.status);const tabs=add(parent,'nav',undefined,'cp-tabs');tabs.setAttribute('aria-label','Competition views');for(const [id,label] of [['open','Discover'],['tracked','Following'],['updates','Updates'],['archive','Closed'],['sources','Sources']]){const b=button(tabs,label,()=>{competitionTab=id;render();});b.setAttribute('aria-current',competitionTab===id?'page':'false');}
 const info=add(parent,'div',undefined,'cp-search-status');add(info,'span',data.lastSearchAt?'Last search: '+competitionDate(data.lastSearchAt):'First search pending');add(info,'span',data.schedule?.label||'Published catalog · no automatic search');
 if(competitionTab==='sources'){renderCompetitionSources(parent);return;}
 if(competitionTab==='updates'){const updates=data.updates||[];if(!updates.length)uxEmpty(parent,'All caught up.','New competitions and material changes will appear here.');for(const u of updates.slice(0,40)){const row=add(parent,'article',undefined,'cp-update');add(row,'small',competitionDate(u.at));add(row,'h3',u.title);add(row,'p',u.message);if(u.before?.deadlineAt||u.before?.deadlineDate)add(row,'p','Previous deadline: '+(u.before.deadlineAt||u.before.deadlineDate));}return;}
 const filters=add(parent,'div',undefined,'cp-filters');for(const [id,name] of [['all','All'],...Object.entries(competitionCategories)]){const b=button(filters,name,()=>{competitionCategory=id;draw();for(const other of filters.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));});b.setAttribute('aria-pressed',String(competitionCategory===id));}const search=add(filters,'input');search.type='search';search.placeholder='Search competitions…';search.setAttribute('aria-label','Search competitions');search.value=competitionQuery;
 const result=add(parent,'p','','cp-result-count'),list=add(parent,'div',undefined,'cp-list');const draw=()=>{list.replaceChildren();const q=competitionQuery.trim().toLowerCase();let items=data.items.filter(c=>(competitionCategory==='all'||c.category===competitionCategory)&&[c.title,c.organizer,c.summary].join(' ').toLowerCase().includes(q));items=items.filter(c=>competitionTab==='tracked'?tracked(c):competitionTab==='archive'?['closed','results','cancelled','judging'].includes(c.status):!['closed','results','cancelled','judging'].includes(c.status)&&data.decisions[c.id]?.status!=='skip');const order=c=>c.startsAt&&Date.parse(c.startsAt)>Date.now()?c.startsAt:c.deadlineAt||c.deadlineDate||'2099-01-01';items.sort((a,b)=>Date.parse(order(a))-Date.parse(order(b)));result.textContent=items.length+' competition'+(items.length===1?'':'s')+' · deadlines shown in China time when the exact timezone is known';if(!items.length)uxEmpty(list,competitionTab==='tracked'?'Your shortlist starts here.':'Nothing matching right now.','Track a competition from Discover, or try another category.');for(const c of items)renderCompetitionCard(list,c);};search.oninput=()=>{competitionQuery=search.value;draw();};draw();
}
function renderCompetitionCard(parent,c){
 const tracked=['interested','preparing','submitted'].includes(competitionData.decisions[c.id]?.status),card=add(parent,'article',undefined,'cp-card');card.dataset.category=c.category;const top=add(card,'div',undefined,'cp-card-top');add(top,'span',competitionCategories[c.category],'cp-category');const status=add(top,'span',competitionCountdown(c),'cp-countdown');if(c.deadlineAt&&Date.parse(c.deadlineAt)-Date.now()<3*86400000&&!['judging','closed','results'].includes(c.status)||c.deadlineDate&&c.deadlineDate<=shiftDay(localDay(),3))status.classList.add('is-soon');add(card,'h2',c.title);add(card,'p',c.organizer,'cp-organizer');add(card,'p',c.summary,'cp-description');const meta=add(card,'div',undefined,'cp-card-meta');add(meta,'span','◷ '+competitionDeadline(c));add(meta,'span','✦ '+(c.prize||'Prize not confirmed'));if(c.startsAt)add(meta,'span','Starts '+competitionDate(c.startsAt,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));if(c.registrationDeadlineAt)add(meta,'span','Register by '+competitionDate(c.registrationDeadlineAt,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));
 const details=add(card,'details');add(details,'summary','Requirements & sources');const inside=add(details,'div',undefined,'cp-details');const ul=add(inside,'ul');for(const text of c.requirements||[])add(ul,'li',text);for(const [label,value] of [['Eligibility',c.eligibility],['Cost',c.cost],['Format',c.format],['Organizer deadline',c.deadlineOriginal]])if(value){const line=add(inside,'p');add(line,'strong',label+': ');add(line,'span',value);}add(inside,'p',c.verified?'Checked against an official organizer source.':'Needs verification. Do not rely on the deadline yet.','cp-verification');if(c.checkedAt)add(inside,'small','Last checked '+competitionDate(c.checkedAt));const links=add(inside,'div',undefined,'cp-source-links');competitionLink(links,'Official page',c.url);if(c.rulesUrl&&c.rulesUrl!==c.url)competitionLink(links,'Rules / timeline',c.rulesUrl);
 const actions=add(card,'div',undefined,'cp-actions');button(actions,tracked?'Following':'Follow',()=>competitionAction({op:'decision',id:c.id,status:tracked?'none':'interested'})).setAttribute('aria-pressed',String(tracked));if(!['closed','results','cancelled','judging'].includes(c.status)){button(actions,'Plan preparation',()=>competitionPrepare(c));button(actions,'Remind me',()=>competitionReminders(c));}competitionLink(actions,'View competition',c.url);const select=add(actions,'select');select.setAttribute('aria-label','Tracking status for '+c.title);for(const [id,name] of [['none','Not following'],['interested','Interested'],['preparing','Preparing'],['submitted','Submitted'],['skip','Skip']]){const o=add(select,'option',name);o.value=id;}select.value=competitionData.decisions[c.id]?.status||'none';select.onchange=()=>competitionAction({op:'decision',id:c.id,status:select.value});
}
function renderCompetitionSources(parent){
 const expl=add(parent,'div',undefined,'cp-source-intro');add(expl,'h2','Discovery wide. Deadlines from the source.');add(expl,'p','These are the official sources used for the published catalog. Open them to check current rules and dates. This phone edition does not run automatic searches.');const health=competitionData.connections?.codeforces;
 for(const source of competitionData.sources||[]){const row=add(parent,'article',undefined,'cp-source-row');const copy=add(row,'div');competitionLink(copy,source.name,source.url);add(copy,'p',source.notes);let status=source.method==='api'?(health?.lastSuccess?'API connected':'Official API source'):source.method==='optional-api'?'Optional account connection':source.method==='discovery'?'Discovery directory':'Official source';add(row,'span',status,'cp-source-badge');if(source.id==='codeforces'&&health){if(health.error)add(copy,'small',health.error);if(health.lastSuccess)add(copy,'small','Last API success: '+competitionDate(health.lastSuccess));}}
 const foot=add(parent,'p','Calendar exports include competitions you follow. Date-only deadlines stay all-day events, with a warning when the closing hour is unconfirmed.','cp-notice');
}
function competitionPrepare(c){const d=plannerDialog('Prepare for competition','Give this competition some time.');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');add(form,'h3',c.title);const name=studioInput(form,'Next step','Read rules and outline entry: '+c.title,{required:true}),date=studioInput(form,'Plan date',plannerDate||localDay(),{type:'date',required:true}),minutes=studioInput(form,'Minutes',30,{type:'number',required:true});minutes.min=1;minutes.max=720;const save=add(form,'button','Add preparation task','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();if(!name.value.trim())return;saveTask({...newPlannedTask('morning'),title:name.value.trim(),date:date.value,minutes:Number(minutes.value),sticker:c.category==='video'?'ai':c.category==='build'?'engineering':'exams',notes:c.title+'\n'+c.url+'\nDeadline: '+competitionDeadline(c)});void competitionAction({op:'decision',id:c.id,status:'preparing'});d.close();youtubeToast('Preparation task added to '+date.value+'.');};d.showModal();}
function competitionReminders(c){if(!c.deadlineAt){uxReminder({title:'Check closing time: '+c.title,notes:c.url+'\nClosing hour is unconfirmed. Choose your own reminder time.'});return;}const d=plannerDialog('Competition reminders','Stay ahead of the deadline.');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');add(form,'h3',c.title);add(form,'p',competitionDeadline(c));const fields=[];for(const [hours,label] of [[168,'7 days before'],[72,'3 days before'],[24,'24 hours before'],[3,'3 hours before']]){const wrap=add(form,'label',undefined,'ux-repeat-toggle'),input=add(wrap,'input');input.type='checkbox';input.checked=hours===24;input.disabled=Date.parse(c.deadlineAt)-hours*3600000<=Date.now();if(input.disabled)input.checked=false;add(wrap,'span',label+(input.disabled?' · already passed':''));fields.push({hours,input});}add(form,'p','Reminders appear while LifePilot is open on this phone.');const error=add(form,'p','','ux-error'),save=add(form,'button','Save reminders','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();const chosen=fields.filter(f=>f.input.checked&&!f.input.disabled);if(!chosen.length){error.textContent='Choose at least one future reminder.';return;}for(const {hours} of chosen){const id='comp-'+c.id+'-'+hours,existing=taskClient.state.tasks.find(t=>t.id===id),at=uxDateTime(new Date(Date.parse(c.deadlineAt)-hours*3600000));saveTask({...newPlannedTask(),...(existing||{}),id,title:c.title+' · deadline in '+hours+'h',date:at.slice(0,10),minutes:0,reminderOnly:true,remindAt:at,done:false,archived:false,notes:c.url});}void competitionAction({op:'decision',id:c.id,status:['preparing','submitted'].includes(competitionData.decisions[c.id]?.status)?competitionData.decisions[c.id].status:'interested'});d.close();youtubeToast('Competition reminders saved.');};d.showModal();}
function competitionAddLink(){const d=plannerDialog('Add competition','Keep an opportunity on your radar.');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');const name=studioInput(form,'Competition name','',{required:true}),url=studioInput(form,'Official link','',{type:'url',required:true}),label=add(form,'label');add(label,'span','Category');const category=add(label,'select');for(const [id,title] of Object.entries(competitionCategories)){const o=add(category,'option',title);o.value=id;}add(form,'p','Saved links are marked Needs verification. Check the official rules yourself before planning an entry.');const save=add(form,'button','Save competition','ux-primary');save.type='submit';form.onsubmit=async e=>{e.preventDefault();if(!name.value.trim())return;const saved=await competitionAction({op:'add',item:{id:'custom-'+crypto.randomUUID(),title:name.value.trim(),url:url.value,category:category.value,summary:'Added on this phone. Check the official rules to verify details.',organizer:'To verify'}});if(saved)d.close();};d.showModal();}

/* competitions client end */
const $ = selector => document.querySelector(selector);
const view = $('#view');
const player = $('#player');
let chineseFocusMode=false;
let chineseDay = Number(read('chinese-day').day) || 1;
let chineseMonth=/^\d{4}-(0[1-9]|1[0-2])$/.test(read('chinese-day').month||'')?read('chinese-day').month:localDay().slice(0,7);
let chineseCalendarOpen=false;
let feedSignature = '';
let model, failure, stopScene = () => {}, activeVideo, request = 0;

function read(key) {
  try { return JSON.parse(localStorage.getItem('studio-' + key)) ?? {}; }
  catch { return {}; }
}
function write(key, value) {
  try { localStorage.setItem('studio-' + key, JSON.stringify(value)); }
  catch { $('#connection').textContent = 'Browser storage unavailable'; }
}
function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}
function button(parent, text, action) {
  const el = add(parent, 'button', text);
  el.type = 'button';
  el.onclick = action;
  return el;
}
function link(parent, route, text, className) {
  const el = add(parent, 'a', text, className);
  el.href = '#' + route;
  return el;
}
function pageHeader(title, text) {
  const block = add(view, 'header', undefined, 'page-head');
  add(block, 'h1', title);
  add(block, 'p', text, 'quiet');
}
function heading(parent, title) {
  add(add(parent, 'div', undefined, 'section-head'), 'h2', title);
}
function currentRoute() {
  const route = location.hash.slice(1).split('/')[0];
  return Object.hasOwn(sections, route) && !removedSections.has(route) ? route : 'home';
}
function paperSection(paper) {
 const subject=paper.title+' '+paper.summary;
 return /software (?:engineer|develop|architect|test)|code (?:generat|review|repair|quality)|program (?:repair|synthesis|analysis)|debugg|codebase|repositor|unit test|integration test|web (?:app|develop)|app(?:lication)? development|microservice|devops|continuous (?:integration|delivery)|technical debt|pull request/i.test(subject)?'software':'ai';
}
function openPaper(paper) {
 const dialog=add(document.body,'dialog',undefined,'paper-reader');dialog.setAttribute('aria-label',paper.title);
 const header=add(dialog,'header');add(header,'h2',paper.title);button(header,'✕',()=>dialog.close()).setAttribute('aria-label','Close paper reader');
 const toolbar=add(dialog,'div',undefined,'paper-reader-toolbar');
 const layout=add(dialog,'div',undefined,'paper-reader-layout');const reading=add(layout,'section',undefined,'paper-document');
 const abstract=add(reading,'div',undefined,'reader-abstract');abstract.hidden=true;add(abstract,'p',paper.published.slice(0,10)+' · arXiv preprint','eyebrow');add(abstract,'h3','Abstract');add(abstract,'p',paper.summary);
 const pdfPane=add(reading,'div',undefined,'paper-pdf-pane');
 const loading=add(pdfPane,'p','Loading the full paper…','pdf-loading');loading.setAttribute('role','status');
 const tools=add(toolbar,'div',undefined,'pdf-controls');
 let dispose,closed=false;
 async function loadPDF(){
  loading.hidden=false;loading.textContent='Loading the full paper…';
  try{
   const {mountPaperReader}=await import('/pdf-reader.js');if(closed)return;
   dispose=await mountPaperReader({container:pdfPane,toolbar:tools,paper,onPage:page=>{const saved=read('paper-pages');saved[paper.id]=page;write('paper-pages',saved)}});
   loading.hidden=true;
  }catch{if(closed)return;tools.replaceChildren();loading.textContent='Could not load the paper. Check your connection and try again.';button(tools,'Retry',loadPDF);}
 }
 void loadPDF();
 const abstractButton=button(toolbar,'Abstract',()=>{abstract.hidden=!abstract.hidden;pdfPane.hidden=!abstract.hidden;abstractButton.setAttribute('aria-pressed',String(!abstract.hidden))});abstractButton.setAttribute('aria-pressed','false');
 const notesButton=button(toolbar,'Notes',()=>{layout.classList.toggle('notes-hidden');notesButton.setAttribute('aria-pressed',String(!layout.classList.contains('notes-hidden')))});notesButton.setAttribute('aria-pressed','true');
 button(toolbar,'Fullscreen',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await dialog.requestFullscreen()}catch{}});
 const notes=add(layout,'section',undefined,'paper-reader-notes');add(notes,'p','YOUR THINKING SPACE','eyebrow');add(notes,'h3','Make the idea yours.');
 add(notes,'p','What problem does it solve? What is the key idea? Where could it help your app?','quiet');
 const label=add(notes,'label','Paper notes');label.htmlFor='paper-notes';const textarea=add(notes,'textarea');textarea.id='paper-notes';textarea.placeholder='Key idea…\n\nWhat I understand…\n\nQuestions…\n\nHow I could use this…';textarea.value=read('paper-notes')[paper.id]||'';
 const status=add(notes,'p','Saved in this browser','quiet');status.setAttribute('role','status');
 textarea.oninput=()=>{try{const saved=read('paper-notes');saved[paper.id]=textarea.value;localStorage.setItem('studio-paper-notes',JSON.stringify(saved));status.textContent='Notes saved';}catch{status.textContent='Could not save. Copy your notes before closing.'}};
 dialog.addEventListener('close',()=>{closed=true;pdfPane.dispatchEvent(new Event('readerclose'));dispose?.();dialog.remove()});dialog.showModal();
}
function researchDiagram(parent,visual,onClaim){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 800 '+(Math.ceil(visual.nodes.length/2)*160+70));svg.setAttribute('role','group');svg.setAttribute('aria-label',visual.title);svg.classList.add('research-diagram');parent.append(svg);
 function shape(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e;}
 const defs=shape('defs',{}),marker=shape('marker',{id:'research-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'});marker.append(shape('path',{d:'M 0 0 L 10 5 L 0 10 z',fill:'#8d82b2'}));defs.append(marker);svg.append(defs);
 const positions=new Map(visual.nodes.map((n,i)=>{const slot=visual.nodes.length===4&&i>=2?5-i:i;return[n.id,{x:210+(slot%2)*380,y:85+Math.floor(slot/2)*160}]}));
 for(const edge of visual.edges){const a=positions.get(edge.from),b=positions.get(edge.to);if(!a||!b)continue;let path;
  if(a.x===b.x&&Math.abs(a.y-b.y)>170){path=`M ${a.x-140} ${a.y} C ${a.x-200} ${a.y}, ${b.x-200} ${b.y}, ${b.x-140} ${b.y}`;}
  else{const dx=b.x-a.x,dy=b.y-a.y,t=Math.min(140/(Math.abs(dx)||1),38/(Math.abs(dy)||1));path=`M ${a.x+dx*t} ${a.y+dy*t} L ${b.x-dx*t} ${b.y-dy*t}`;}
  const line=shape('path',{d:path,fill:'none',stroke:'#8d82b2','stroke-width':2,'marker-end':'url(#research-arrow)'});line.append(shape('title',{},edge.label));svg.append(line);
 }
 for(const node of visual.nodes){const p=positions.get(node.id),g=shape('g',{tabindex:0,role:'button','aria-label':node.label+' — show supporting explanation'});g.append(shape('rect',{x:p.x-140,y:p.y-38,width:280,height:76,rx:14,fill:'#fff',stroke:'#c6b8e4','stroke-width':1.5}));
  const words=node.label.split(' '),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).length>22)lines.push(word);else lines[lines.length-1]+=(lines.at(-1)?' ':'')+word;}
  const text=shape('text',{x:p.x,y:p.y-(lines.length-1)*13+6,'text-anchor':'middle',fill:'#302940','font-size':24,'font-family':'Inter, sans-serif'});lines.forEach((line,i)=>text.append(shape('tspan',{x:p.x,dy:i?26:0},line)));g.append(text);g.onclick=()=>onClaim(node.claimIds);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onClaim(node.claimIds)}};svg.append(g);
 }
}
function researchDesk(){
 const research=model.research||model.systemsLibrary?.research,edition=research?.edition;
 const category=location.hash.split('/')[1]==='software'?'software':'ai';
 const selectedBrief=edition?.briefs.find(b=>b.id===location.hash.split('/')[2]&&b.category===category);
 if(selectedBrief){
  const top=add(view,'header',undefined,'research-head');const back=add(top,'a','Research desk','concept-back');back.href='#papers/'+category;add(top,'p','FOUNDATIONS · '+edition.papers.filter(p=>p.category===category).length+' PAPERS','eyebrow');add(top,'h1',selectedBrief.title);add(top,'p',selectedBrief.question,'quiet');
  const layout=add(view,'div',undefined,'research-reading-layout'),article=add(layout,'article',undefined,'research-article');
  const figure=add(article,'figure',undefined,'research-figure');add(figure,'h2',selectedBrief.visual.title);
  researchDiagram(figure,selectedBrief.visual,ids=>{for(const el of article.querySelectorAll('[data-claim]'))el.classList.toggle('claim-highlight',ids.includes(el.dataset.claim));article.querySelector('[data-claim="'+ids[0]+'"]')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});});add(figure,'figcaption',selectedBrief.visual.caption);
  for(const claim of selectedBrief.claims){const block=add(article,'section',undefined,'research-claim');block.dataset.claim=claim.id;add(block,'p',claim.type==='finding'?'FROM THE PAPERS':claim.type==='interpretation'?'FOR YOUR APPS · INTERPRETATION':'LIMITATIONS','claim-kind');add(block,'p',claim.text);
   const references=add(block,'div',undefined,'claim-references');for(const ref of claim.refs){const paper=edition.papers.find(p=>p.id===ref.paperId);const label=paper.title.split(':')[0];button(references,label+' · p. '+ref.page,()=>openPaper({...paper,initialPage:ref.page}));}
  }
  const takeaway=add(article,'section',undefined,'research-takeaway');add(takeaway,'h2','Keep this idea');add(takeaway,'p',selectedBrief.takeaway.text);
  const provenance=add(article,'details',undefined,'research-provenance');add(provenance,'summary','Sources & review');add(provenance,'p',edition.review.method,'quiet');for(const paper of edition.papers.filter(p=>p.category===category)){const row=add(provenance,'div');button(row,paper.title,()=>openPaper(paper));add(row,'p','Pinned version · '+paper.id.split('/abs/')[1],'quiet');}
  const notes=add(layout,'section',undefined,'research-notes');add(notes,'h2','Your thinking');const label=add(notes,'label','Connections, questions, ideas for your app');label.htmlFor='research-notes';const input=add(notes,'textarea');input.id='research-notes';input.placeholder='What does this change for something I’m building?';const key=edition.week+'/'+selectedBrief.id;input.value=read('research-notes')[key]||'';const status=add(notes,'p','Saved on this browser','quiet');status.setAttribute('role','status');input.oninput=()=>{try{const saved=read('research-notes');saved[key]=input.value;localStorage.setItem('studio-research-notes',JSON.stringify(saved));status.textContent='Notes saved'}catch{status.textContent='Could not save. Copy your notes before closing.'}};
  return;
 }
 pageHeader('Research desk','A few papers. One clear idea at a time.');
 const tabs=add(view,'nav',undefined,'research-tabs');for(const [key,title]of [['ai','AI & Agents'],['software','Software Development']]){const a=add(tabs,'a',title);a.href='#papers/'+key;if(key===category)a.setAttribute('aria-current','page')}
 const state=add(view,'div',undefined,'research-status');
 add(state,'span',!research?.configured?'Automatic updates need setup':research.status==='running'?'Preparing the next edition…':research.due?'Update delayed · previous edition retained':'Edition ready','quiet');
 if(edition)add(state,'span','Published '+new Date(edition.publishedAt).toLocaleDateString(undefined,{month:'short',day:'numeric'}),'quiet');
 if(research?.configured&&research.due&&research.status!=='running'){const retry=button(state,'Retry now',async()=>{retry.disabled=true;retry.textContent='Starting…';try{const r=await fetch('/api/research/retry',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(!r.ok)throw Error();await load()}catch{retry.textContent='Could not start. Try again.';retry.disabled=false}});}
 if(research?.lastError){const details=add(state,'details');add(details,'summary','Update status');add(details,'p',research.lastError,'quiet');if(research.nextAttempt)add(details,'p','Next attempt: '+new Date(research.nextAttempt).toLocaleString(),'quiet')}
 if(!edition){add(view,'p','Your first reviewed research brief is being prepared.','empty quiet');return;}
 const brief=edition.briefs.find(b=>b.category===category);
 if(brief){const card=add(view,'a',undefined,'research-feature');card.href='#papers/'+category+'/'+brief.id;add(card,'p','FOUNDATIONAL RESEARCH BRIEF','eyebrow');add(card,'h2',brief.title);add(card,'p',brief.question);const art=add(card,'div',undefined,'research-feature-art');for(const node of brief.visual.nodes.slice(0,4))add(art,'span',node.label);add(card,'span','Read the brief','research-open');}
 const papers=edition.papers.filter(p=>p.category===category).slice(0,3),library=add(view,'section',undefined,'research-picks');library.setAttribute('aria-label','Selected papers');
 for(const paper of papers){const card=add(library,'article');add(card,'p',(paper.foundational?'FOUNDATION':'SELECTED PAPER')+' · '+paper.published.slice(0,4),'eyebrow');add(card,'h3',paper.title);add(card,'p',paper.reason,'quiet');button(card,'Read paper',()=>openPaper(paper));const save=button(card,read('saved-papers')[paper.id]?'Saved':'Save paper',()=>{const saved=read('saved-papers');if(saved[paper.id])delete saved[paper.id];else saved[paper.id]=paper;write('saved-papers',saved);save.textContent=saved[paper.id]?'Saved':'Save paper'});}
}
function refreshConceptCompletion(){
 const watched=read('watched');
 for(const label of view.querySelectorAll('[data-concept-ids]')){
  const ids=label.dataset.conceptIds.split(',').filter(Boolean),done=ids.filter(id=>watched[id]).length;
  label.textContent=done+' / '+ids.length+' finished';
  label.classList.toggle('is-finished',ids.length>0&&done===ids.length);
 }
}
function conceptCollections(){
 const library=model.systemsLibrary||{},videos=library.videos||[];
 const collections=library.collections||[];
 const selected=collections.find(c=>c.id===location.hash.split('/')[1]);
 const head=add(view,'header',undefined,'concept-head');
 if(selected){const back=add(head,'a','All collections','concept-back');back.href='#systems';}
 add(head,'h1',selected?selected.title:'Deep Concepts');
 if(!selected){const ids=new Set(collections.flatMap(c=>c.videos));add(head,'p',ids.size+' selected videos · '+collections.length+' collections','concept-library-count');}
 if(selected){
  const tabs=add(view,'nav',undefined,'concept-tabs');tabs.setAttribute('aria-label','Concept collections');
  for(const collection of collections){const tab=add(tabs,'a',collection.title);tab.href='#systems/'+collection.id;if(collection.id===selected.id)tab.setAttribute('aria-current','page');}
  if(selected.learningSequence?.length){
    add(head,'p',selected.goal,'quiet');
    const core=selected.learningSequence.filter(step=>!step.optional),minutes=Math.ceil(core.reduce((total,step)=>total+(videos.find(v=>v.id===step.videoId)?.duration||0),0)/60);
    const meta=add(head,'div',undefined,'concept-session');add(meta,'span',core.length+' core · '+minutes+' min');
    const completion=add(meta,'span','','concept-completion');completion.dataset.conceptIds=core.map(step=>step.videoId).join(',');
    const controls=add(view,'nav',undefined,'concept-platforms');controls.setAttribute('aria-label',selected.filterLabel||'Filter by platform');
    const extra=selected.learningSequence.filter(step=>step.optional);
    const sequence=add(view,'ol',undefined,'concept-sequence');sequence.setAttribute('aria-label','Recommended watching order');
    const extensions=add(view,'details',undefined,'concept-extensions');const extraSummary=add(extensions,'summary','Explore further · '+extra.length+' videos');
    const optionalSequence=add(extensions,'ol',undefined,'concept-sequence');optionalSequence.setAttribute('aria-label','Optional architecture extensions');
    const filterButtons=[];let autoExpanded=false;
    const facets=['All',...new Set(selected.learningSequence.map(step=>step.topic||step.platform||'Web'))];
    for(const platform of facets){
      const control=button(controls,platform,()=>{
        for(const [label,element] of filterButtons)element.setAttribute('aria-pressed',String(label===platform));
        for(const item of [...sequence.children,...optionalSequence.children])item.hidden=platform!=='All'&&item.dataset.platform!==platform;
        sequence.hidden=![...sequence.children].some(item=>!item.hidden);
        extensions.hidden=![...optionalSequence.children].some(item=>!item.hidden);
        const extraCount=[...optionalSequence.children].filter(item=>!item.hidden).length;extraSummary.textContent='Explore further · '+extraCount+' '+(extraCount===1?'video':'videos');
        if(sequence.hidden&&!extensions.hidden){autoExpanded=!extensions.open||autoExpanded;extensions.open=true;}
        else if(autoExpanded){extensions.open=false;autoExpanded=false;}
      });control.setAttribute('aria-pressed',String(platform==='All'));filterButtons.push([platform,control]);
    }
    for(const [index,step] of selected.learningSequence.entries()){
      const video=videos.find(v=>v.id===step.videoId);if(!video)continue;
      const item=add(step.optional?optionalSequence:sequence,'li',undefined,'concept-step');item.dataset.platform=step.topic||step.platform||'Web';
      const top=add(item,'header');add(top,'span',(step.optional?'EXPLORE':String(index+1).padStart(2,'0'))+' · '+item.dataset.platform+' · '+video.publishedAt.slice(0,10),'eyebrow');add(top,'h2',step.title);
      videoCards(item,[{...video,note:undefined,task:undefined}],'');
      add(item,'p',step.why,'quiet');add(item,'p',step.guide,'concept-watch-guide');
      if(step.decisionPrompt){const challenge=add(item,'details',undefined,'concept-decision');add(challenge,'summary','Challenge the design');add(challenge,'p',step.decisionPrompt,'quiet');}
    }
    const context=add(view,'details',undefined,'concept-platform-context');add(context,'summary',selected.contextTitle||'What changes between platforms?');
    const comparison=add(context,'div',undefined,'concept-platform-notes');
    for(const note of selected.platformNotes||[]){const item=add(comparison,'section');add(item,'h3',note.platform);add(item,'p',note.text,'quiet');const source=add(item,'a','Source guide');source.href=note.url;source.target='_blank';source.rel='noopener noreferrer';}
    const apply=add(view,'details',undefined,'concept-apply');add(apply,'summary',selected.applyTitle||'Trace it in LifePilot');add(apply,'p',selected.apply,'quiet');refreshConceptCompletion();return;
  }
  const room=add(view,'section',undefined,'concept-videos');room.setAttribute('aria-label',selected.title+' videos');
  const chosen=selected.videos.map(id=>videos.find(v=>v.id===id)).filter(Boolean);
  videoCards(room,chosen.map(v=>({...v,note:v.publishedAt.slice(0,10),task:undefined})),'No videos added yet.');
  return;
 }
 const shelf=add(view,'div',undefined,'concept-shelf');
 for(const collection of collections){
  const chosen=collection.videos.map(id=>videos.find(v=>v.id===id)).filter(Boolean);
  const card=add(shelf,'a',undefined,'concept-collection');card.href='#systems/'+collection.id;card.style.setProperty('--collection-color',collection.color);
  const art=add(card,'div',undefined,'concept-art');
  if(chosen[0]){const image=add(art,'img');image.src='https://i.ytimg.com/vi/'+chosen[0].id+'/hqdefault.jpg';image.alt='';image.loading='lazy';}
  const core=collection.learningSequence?.filter(step=>!step.optional),coreIds=core?.map(step=>step.videoId)||collection.videos;
  add(art,'span',core?core.length+' core · '+(chosen.length-core.length)+' optional':chosen.length+' videos','concept-count');
  const copy=add(card,'div',undefined,'concept-copy');add(copy,'h2',collection.title);add(copy,'p',collection.cue);
  const completion=add(copy,'span','','concept-completion');completion.dataset.conceptIds=coreIds.join(',');
 }
 refreshConceptCompletion();
}
function playlistPreferences(key) {
  return { dailyLimit: key==='chinese'?3:key==='sprindi'?20:key==='systems'?6:key==='agents'?5:key==='stack'?5:1, resume:true, reminders:key==='chinese', start:'19:00', end:'20:30', ...read('playlist-settings')[key], ...(key==='chinese'?taskClient?.state.chineseSchedule||{}:{}) };
}
function savedVideos() {
  return Object.values(read('saved')).map(video =>
    model.local.find(local => local.id === video.id) ?? video
  );
}
let youtubePlayer, progressTimer, youtubeAPI, stopTracking = () => {};
function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve();
  if (!youtubeAPI) youtubeAPI = new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = resolve;
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => { youtubeAPI = null; reject(new Error('Player API unavailable')); };
    document.head.append(script);
  });
  return youtubeAPI;
}
function trackEmbed(frame, video, status) {
  let position = 0, duration = 0, state = -1, connected = false;
  const origin = 'https://www.youtube-nocookie.com';
  const send = message => frame.contentWindow?.postMessage(JSON.stringify(message), origin);
  const listen = () => send({ event: 'listening', id: video.id, channel: 'daily-feed' });
  const receive = event => {
    if (event.source !== frame.contentWindow || event.origin !== origin || activeVideo !== video) return;
    let message;
    try { message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch { return; }
    if (!message || typeof message !== 'object') return;
    if (message.event === 'onReady' || message.event === 'initialDelivery') {
      connected = true;
      status.textContent = 'Progress connected';
      send({ event: 'command', func: 'addEventListener', args: ['onStateChange'] });
    }
    if (message.info && typeof message.info === 'object') {
      if (Number.isFinite(message.info.currentTime)) position = message.info.currentTime;
      if (Number.isFinite(message.info.duration)) duration = message.info.duration;
      if (Number.isFinite(message.info.playerState)) state = message.info.playerState;
    }
    if (message.event === 'onStateChange' && Number.isFinite(message.info)) state = message.info;
    if (duration > 0) {
      connected = true;
      status.textContent = state === 1 ? '● Tracking live' : state === 0 ? '★ Finished' : 'Progress saved automatically';
      if ([0, 1, 2].includes(state) || position > 0) recordProgress(video, state === 0 ? duration : position, duration, state === 0);
    }
  };
  window.addEventListener('message', receive);
  frame.addEventListener('load', listen);
  const handshake = setInterval(() => { if (!connected) listen(); }, 1000);
  listen();
  return () => {
    clearInterval(handshake);
    window.removeEventListener('message', receive);
    frame.removeEventListener('load', listen);
  };
}
function timeLabel(seconds) {
  const value = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
}
function orderAIPlaylist() {
  if (currentRoute() !== 'ai') return;
  const watched=read('watched');
  for (const grid of view.querySelectorAll('.queue, .cards')) {
    const cards=[...grid.children].filter(card=>card.dataset.videoId);
    const sorted=[...cards].sort((a,b)=>Number(Boolean(watched[a.dataset.videoId]))-Number(Boolean(watched[b.dataset.videoId])) || Number(a.dataset.originalOrder)-Number(b.dataset.originalOrder));
    if (sorted.some((card,index)=>card!==cards[index])) for (const card of sorted) grid.append(card);
    sorted.forEach((card,index)=>{const number=card.querySelector('.queue-index');if(number)number.textContent=String(index+1).padStart(2,'0');});
  }
}
function refreshProgress(id) {
  if(currentRoute()==='chinese'&&model){const items=editionVideos('chinese'),done=chineseWatched(),count=items.filter(v=>done[v.id]).length;const session=view.querySelector('.chinese-session');if(session){session.querySelector('p').textContent=`${count} of ${items.length} listened`;session.querySelector('progress').value=count;const button=session.querySelector('button');if(button)button.textContent=count===items.length?'Listen again':'Continue listening';}}

  const complete = Boolean((currentRoute()==='chinese'||activeVideo?.chineseSessionId?chineseWatched(activeVideo?.chineseSessionId):read('watched'))[id]);
  const entry = (currentRoute()==='chinese'||activeVideo?.chineseSessionId)?read('chinese-progress')[(activeVideo?.chineseSessionId||chineseSession()?.id)+':'+id]:read('progress')[id];
  const percent = complete ? 100 : Math.min(99.9, (entry?.position || 0) / (entry?.duration || 1) * 100);
  if(taskClient)for(const t of taskClient.state.tasks.filter(t=>!t.archived&&t.date===localDay()&&t.video?.id===id)){if((complete&&!t.done)||Math.abs((t.savedPercent||0)-percent)>=5||(entry?.duration>0&&t.video.duration!==Math.round(entry.duration)))taskClient.save({...t,done:t.done||complete,savedPercent:complete?100:Math.min(99,Math.floor(percent)),video:{...t.video,duration:Math.round(entry?.duration)||t.video.duration||0}});}
  document.querySelectorAll('[data-progress-id]').forEach(el => {
    if (el.dataset.progressId !== id) return;
    el.classList.toggle('is-complete', complete);
    el.style.setProperty('--watch-fill', `${percent}%`);
    el.classList.toggle('has-progress', percent > 0);
    el.querySelector('progress').value = percent;
    el.querySelector('.watch-percent').textContent = complete ? 'Completed' : percent > 0 ? 'Your progress' : 'Ready when you are';
    el.querySelector('.progress-value').textContent = `${Math.floor(percent)}%`;
    el.querySelector('.progress-time').textContent = entry?.duration ? `${timeLabel(complete ? entry.duration : entry.position)} / ${timeLabel(entry.duration)}` : 'Start your next listen';
    el.querySelector('.progress-remaining').textContent = complete ? 'Nicely done' : entry?.duration ? `${timeLabel(entry.duration - entry.position)} left` : '';
    const star = el.querySelector('.completion-star');
    star.hidden = !complete;
    star.title = 'Video finished';
  });
  document.querySelectorAll('[data-watch-id]').forEach(el => {
    if (el.dataset.watchId !== id) return;
    el.textContent = complete ? '★ Watched' : 'Mark watched';
    el.setAttribute('aria-pressed', String(complete));
  });
  orderAIPlaylist();
  if(currentRoute()==='home'&&model&&!player.open)refreshTodayProgress();
  if(currentRoute()==='systems')refreshConceptCompletion();
}
function progressIndicator(parent, video) {
  const wrap = add(parent, 'div', undefined, 'watch-progress');
  wrap.dataset.progressId = video.id;
  const caption = add(wrap, 'div', undefined, 'progress-caption');
  add(caption, 'span', '', 'watch-percent');
  add(caption, 'span', '', 'progress-value');
  const rail = add(wrap, 'div', undefined, 'progress-rail');
  const line = add(rail, 'progress');
  line.max = 100;
  line.value = 0;
  line.setAttribute('aria-label', 'Watch progress for ' + video.title);
  const star = add(rail, 'span', '★', 'completion-star');
  star.hidden=true;
  star.setAttribute('aria-label', 'Video finished');
  const timing = add(wrap, 'div', undefined, 'progress-timing');
  add(timing, 'span', '', 'progress-time');
  add(timing, 'span', '', 'progress-remaining');
  refreshProgress(video.id);
}
const recentProgressWrites=new Map();
function recordProgress(video, position, duration, ended = false) {
  if (!Number.isFinite(position) || !Number.isFinite(duration) || duration <= 0) return;
  const last=recentProgressWrites.get(video.id),now=performance.now();
  if(!ended&&last&&now-last.at<900&&Math.abs(position-last.position)<1&&duration===last.duration)return;
  recentProgressWrites.set(video.id,{at:now,position,duration});
  const progress = read('progress');
  progress[video.id] = { position, duration };
  if(video.chineseSessionId){const daily=read('chinese-progress');daily[video.chineseSessionId+':'+video.id]={position,duration};write('chinese-progress',daily);}
  write('progress', progress);
  const positions = read('position');
  positions[video.id] = ended ? 0 : position;
  write('position', positions);
  if (ended) {
    if(video.chineseSessionId)recordChineseWatch(video,true);
    const watched = read('watched');
    watched[video.id] = true;
    write('watched', watched);
    for(const task of taskClient.state.tasks.filter(t=>t.video?.id===video.id&&!t.done&&!t.archived&&t.date<=localDay()))taskClient.save({...task,done:true});
    if(currentRoute()==='chinese')advanceChinese(video.id);
    const group=videoGroup(video);if(['ai','stack'].includes(group)&&isManagedNewsVideo(video.id,group))void aiManage('finish',{id:video.id},group);
  }
  refreshProgress(video.id);
}
function videoControls(parent, video) {
  const id = video.id;
  const saved = read('saved');
  const watched = video.chineseSessionId?chineseWatched(video.chineseSessionId):read('watched');
  const save = button(parent, saved[id] ? (currentRoute() === 'sprindi' ? 'Saved' : 'Remove from saved') : 'Save', () => {
    const latest = read('saved');
    if (latest[id]) delete latest[id]; else latest[id] = video;
    write('saved', latest);
    save.textContent = latest[id] ? (currentRoute() === 'sprindi' ? 'Saved' : 'Remove from saved') : 'Save';
    save.setAttribute('aria-pressed', String(Boolean(latest[id])));
    if (currentRoute() === 'saved' && !player.open) render();
  });
  save.setAttribute('aria-pressed', String(Boolean(saved[id])));
  const watch = button(parent, watched[id] ? '✓ Watched' : (currentRoute() === 'sprindi' ? 'Done' : 'Mark watched'), () => {
    const latest = video.chineseSessionId?chineseWatched(video.chineseSessionId):read('watched');
    if (latest[id]) delete latest[id]; else latest[id] = true;
    if(video.chineseSessionId)recordChineseWatch(video,!!latest[id]);
    write('watched', latest);
    for(const task of taskClient.state.tasks.filter(t=>t.video?.id===id&&t.date===localDay()&&!t.archived&&t.done!==!!latest[id]))taskClient.save({...task,done:!!latest[id]});
    const group=videoGroup(video);if(['ai','stack'].includes(group)&&isManagedNewsVideo(id,group)){void aiManage(latest[id]?'finish':'unfinish',{id},group);}
    refreshProgress(id);
    if(currentRoute()==='chinese'&&latest[id])advanceChinese(id);
    watch.setAttribute('aria-pressed', String(Boolean(latest[id])));if(currentRoute()==='stack'&&!player.open)render();
  });
  watch.dataset.watchId = id;
  watch.setAttribute('aria-pressed', String(Boolean(watched[id])));
  if(/^[\w-]{11}$/.test(video.id)){const plan=button(parent,'＋ Today',()=>{planVideo(video,videoGroup(video));plan.textContent='✓ In today’s plan';});plan.setAttribute('aria-label','Add '+video.title+' to today');}
  refreshProgress(id);
}
function openVideo(video) {
  if(video.chineseSessionId){const session=chineseSession(video.chineseSessionId);if(session&&!chineseSessionUnlocked(session)){openChineseTask(session);return;}}
  activeVideo = video;
  const chinese = currentRoute() === 'chinese'||video.group==='chinese';

  player.classList.toggle('chinese-player', chinese);
  $('#video-notes').hidden = !chinese;
  $('#notes-text').value = read('notes')[video.id] ?? '';
  $('#notes-status').textContent = $('#notes-text').value ? 'Saved on this browser' : 'Notes save automatically on this browser';
  $('#player-title').textContent = video.title;
  const screen = $('#screen');
  const actions = $('#player-actions');
  screen.replaceChildren();
  actions.replaceChildren();
  if (video.url) {
    const native = add(screen, 'video');
    native.controls = true;
    native.playsInline = true;
    native.preload = 'metadata';
    native.src = video.url;
    native.onloadedmetadata = () => {
      const offset = playlistPreferences(currentRoute()).resume ? (video.chineseSessionId?read('chinese-progress')[video.chineseSessionId+':'+video.id]?.position:read('position')[video.id]) : 0;
      if (Number.isFinite(offset) && offset > 0 && offset < native.duration - 3) native.currentTime = offset;
    };
    const storePosition = () => recordProgress(video, native.currentTime, native.duration, native.ended);
    native.ontimeupdate = storePosition;
    native.onpause = storePosition;
    native.onended = storePosition;
    native.onerror = () => add(screen, 'p', 'This file could not be played. Check that it still exists and uses a codec your browser supports.', 'quiet');
  } else {
    const frame = add(screen, 'iframe');
    frame.title = video.title;
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + video.id + '?enablejsapi=1&origin=' + encodeURIComponent(location.origin) + '&start=' + Math.floor(playlistPreferences(currentRoute()).resume ? ((video.chineseSessionId?read('chinese-progress')[video.chineseSessionId+':'+video.id]?.position:read('position')[video.id]) || 0) : 0);
    const trackingStatus = add(actions, 'span', 'Connecting progress…', 'tracking-status quiet');
    stopTracking();
    stopTracking = trackEmbed(frame, video, trackingStatus);
    loadYouTubeAPI().then(() => {
      if (activeVideo !== video || !frame.isConnected) return;
      youtubePlayer = new window.YT.Player(frame, { events: {
        onReady: () => {
          trackingStatus.textContent = 'Progress connected';
          clearInterval(progressTimer);
          progressTimer = setInterval(() => {
            if (youtubePlayer?.getPlayerState?.() === 1) {
              trackingStatus.textContent = '● Tracking live';
              recordProgress(video, youtubePlayer.getCurrentTime(), youtubePlayer.getDuration());
            }
          }, 1000);
        },
        onStateChange: event => {
          if ([0, 2].includes(event.data)) recordProgress(video, event.target.getCurrentTime(), event.target.getDuration(), event.data === 0);
        }
      } });
    }).catch(() => { /* The iframe message connection continues without the API script. */ });
    const original = add(actions, 'a', 'Original video ↗');
    original.href = 'https://www.youtube.com/watch?v=' + video.id;
    original.target = '_blank';
    original.rel = 'noopener noreferrer';
  }
  progressIndicator(actions, video);
  videoControls(actions, video);
  if(!player.open)player.showModal();
  if(chinese)localizeChinese(player);
}
let chineseSwap=null;

function chineseSession(id,date=chineseMonth+'-'+String(chineseDay).padStart(2,'0')){const key=id||'chinese-'+date;return taskClient?.state.tasks.find(t=>t.id===key)||taskClient?.state.chineseSessions?.[key];}
function chineseWatched(id){const t=chineseSession(id);return Object.fromEntries((t?.done?t.chineseVideoIds:t?.chineseWatched||[]).map(id=>[id,true]));}
function recordChineseWatch(video,done){const t=chineseSession(video.chineseSessionId);if(!t||!chineseSessionUnlocked(t)||!t.chineseVideoIds.includes(video.id))return;const ids=new Set(t.chineseWatched||[]);if(done)ids.add(video.id);else ids.delete(video.id);const completed=t.chineseVideoIds.every(id=>ids.has(id));if(t.done===completed&&JSON.stringify([...ids])===JSON.stringify(t.chineseWatched))return;taskClient.save({...t,chineseWatched:[...ids],done:completed});const bar=view.querySelector('.chinese-day-actions');if(bar){const holder=document.createElement('div');renderChineseDayBar(holder);bar.replaceWith(holder.firstElementChild);}for(const cell of view.querySelectorAll('.chinese-calendar-day')){if(cell.getAttribute('aria-label')?.startsWith('Day '+t.chineseDay+' ·')){cell.classList.toggle('is-watched',completed);cell.querySelector('small').textContent=completed?'✓ Watched':ids.size+' / '+t.chineseVideoIds.length+' watched';}}}
function chineseSessionUnlocked(t){return !t?.chineseDay||t.chineseDay<=chineseDayLimit(courseTasks(taskClient.state),t.chineseMonth);}
function chineseClampSelection(){
 const earlier=courseTasks(taskClient.state).filter(t=>t.chineseDay&&t.chineseMonth<chineseMonth&&!t.done).sort((a,b)=>a.chineseMonth.localeCompare(b.chineseMonth)||a.chineseDay-b.chineseDay)[0];
 if(earlier){chineseMonth=earlier.chineseMonth;chineseDay=earlier.chineseDay;}
 const count=new Date(Number(chineseMonth.slice(0,4)),Number(chineseMonth.slice(5)),0).getDate();
 chineseDay=Math.max(1,Math.min(chineseDay,chineseDayLimit(courseTasks(taskClient.state),chineseMonth,count)||1));
 write('chinese-day',{day:chineseDay,month:chineseMonth});
}
function chooseChineseDay(day){
 const limit=chineseDayLimit(courseTasks(taskClient.state),chineseMonth,new Date(Number(chineseMonth.slice(0,4)),Number(chineseMonth.slice(5)),0).getDate());
 if(day<1||day>limit)return;
 chineseDay=day;chineseFocusMode=false;write('chinese-day',{day,month:chineseMonth});render();
}
function openChineseTask(t){chineseMonth=t.chineseMonth;chineseDay=t.chineseDay;chineseClampSelection();chineseFocusMode=false;location.hash='#chinese';render();window.scrollTo({top:0,behavior:'instant'});}
function renderChineseDayBar(host){
 const t=chineseSession(),entry=model.chineseWeek.days.find(d=>d.day===chineseDay);if(!entry)return;
 const count=t?.chineseVideoIds?.length||3,done=t?.done?count:t?.chineseWatched?.length||0;
 const bar=add(host,'div',undefined,'chinese-day-actions');
 const status=add(bar,'div',undefined,'chinese-session-status');add(status,'span',done+' of '+count+' videos complete');
 const progress=add(status,'progress');progress.max=count;progress.value=done;progress.setAttribute('aria-label','Day '+chineseDay+' video completion');
 const finish=button(bar,t?.done?'Undo day completion':'Mark day watched',()=>{const latest=chineseSession();if(!latest)return;togglePlannedTask(latest);render();});finish.disabled=!t||!chineseSessionUnlocked(t);finish.className='chinese-finish';finish.setAttribute('aria-pressed',String(!!t?.done));
 const nav=add(bar,'div',undefined,'chinese-day-navigation');nav.setAttribute('aria-label','Listening day navigation');
 const previous=button(nav,'Previous day',()=>chooseChineseDay(chineseDay-1));previous.disabled=chineseDay<=1;
 const lastDay=new Date(Number(chineseMonth.slice(0,4)),Number(chineseMonth.slice(5)),0).getDate();
 const next=button(nav,'Next day',()=>chooseChineseDay(chineseDay+1));next.disabled=!t?.done||chineseDay>=lastDay||chineseDay+1>chineseDayLimit(courseTasks(taskClient.state),chineseMonth,lastDay);next.title=next.disabled&&!t?.done?'Complete this day to unlock the next one.':'';
 add(bar,'p',t?.done?(chineseDay<lastDay?'Day complete. Continue when you are ready.':'Your month is complete.'):'Finish this day to unlock the next.','chinese-unlock-hint');
}
function renderChineseMonth(host){
 const count=new Date(Number(chineseMonth.slice(0,4)),Number(chineseMonth.slice(5)),0).getDate(),limit=chineseDayLimit(courseTasks(taskClient.state),chineseMonth,count);
 const sessions=courseTasks(taskClient.state).filter(t=>t.chineseMonth===chineseMonth),completed=sessions.filter(t=>t.done).length;
 const panel=add(host,'section',undefined,'chinese-progress-strip'),toolbar=add(panel,'header',undefined,'chinese-month-toolbar');
 const title=add(toolbar,'div');add(title,'p','YOUR LISTENING JOURNEY','eyebrow');add(title,'span',completed+' of '+count+' days complete','chinese-month-count');
 const tools=add(toolbar,'div',undefined,'chinese-month-tools');
 const toggle=button(tools,chineseCalendarOpen?'Hide month':'View month',()=>{chineseCalendarOpen=!chineseCalendarOpen;calendar.hidden=!chineseCalendarOpen;toggle.textContent=chineseCalendarOpen?'Hide month':'View month';toggle.setAttribute('aria-expanded',String(chineseCalendarOpen));});toggle.setAttribute('aria-expanded',String(chineseCalendarOpen));toggle.setAttribute('aria-controls','chinese-calendar');button(tools,'Study time',chineseScheduleDialog);
 const progress=add(panel,'progress');progress.max=count;progress.value=completed;progress.setAttribute('aria-label','Month completion');
 const calendar=add(panel,'div',undefined,'chinese-calendar-disclosure');calendar.id='chinese-calendar';calendar.hidden=!chineseCalendarOpen;
 add(calendar,'h2',new Intl.DateTimeFormat('en',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(chineseMonth+'-01T12:00:00Z')));
 const grid=add(calendar,'nav',undefined,'chinese-month-grid');grid.setAttribute('aria-label','Chinese month calendar');
 for(const label of ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'])add(grid,'span',label,'chinese-weekday');const offset=(new Date(chineseMonth+'-01T12:00:00Z').getUTCDay()+6)%7;
 for(let i=0;i<offset;i++)add(grid,'span',undefined,'chinese-calendar-gap').setAttribute('aria-hidden','true');
 for(const entry of model.chineseWeek.days.slice(0,count)){const date=chineseMonth+'-'+String(entry.day).padStart(2,'0'),t=chineseSession(undefined,date),done=t?.done,partial=t?.chineseWatched?.length||0,locked=entry.day>limit;
 const cell=button(grid,'',()=>chooseChineseDay(entry.day));cell.className='chinese-calendar-day';cell.disabled=locked;cell.classList.toggle('is-watched',!!done);cell.classList.toggle('is-locked',locked);cell.setAttribute('aria-pressed',String(entry.day===chineseDay));cell.setAttribute('aria-label','Day '+entry.day+' · '+entry.title+' · '+(locked?'Locked':done?'Watched':partial?partial+' videos watched':'Ready'));
 add(cell,'strong',String(entry.day));add(cell,'span',entry.title,'chinese-day-topic');add(cell,'small',locked?'Locked':done?'✓ Watched':partial?partial+' / '+t.chineseVideoIds.length+' watched':'Ready','chinese-day-status');}
 const entry=model.chineseWeek.days.find(d=>d.day===chineseDay),selected=add(host,'header',undefined,'listening-header');
 const intro=add(selected,'div',undefined,'chinese-lesson-heading');add(intro,'p','DAY '+chineseDay+' OF '+count,'eyebrow');add(intro,'h2',entry.title);add(intro,'p',entry.cue||'Listen for the main idea, notice useful phrases, then say it in your own words.','quiet');
 renderChineseDayBar(selected);
 const prefs=playlistPreferences('chinese'),schedule=button(selected,prefs.start+'–'+prefs.end+' · China time',chineseScheduleDialog);schedule.className='chinese-schedule-chip';
}
function chineseScheduleDialog(){
 const d=plannerDialog('Your Chinese routine','A little progress, every day.'),form=add(d,'form',undefined,'chinese-routine-form'),prefs=playlistPreferences('chinese');
 add(form,'p','One task per day is added automatically for the entire month. Changes update unfinished sessions from today onward.');
 const start=studioInput(form,'Start · China time',prefs.start,{type:'time',required:true}),end=studioInput(form,'End · China time',prefs.end,{type:'time',required:true});
 const label=add(form,'label');add(label,'span','Videos per day');const limit=add(label,'select');for(let n=1;n<=3;n++){const o=add(limit,'option',String(n));o.value=n;}limit.value=prefs.dailyLimit;
 const toggle=add(form,'label'),notify=add(toggle,'input');notify.type='checkbox';notify.checked=prefs.reminders;add(toggle,'span','Remind me at the start');add(form,'p','Reminders appear while LifePilot is open on this phone.');const error=add(form,'p','','ux-error');error.setAttribute('role','status');const save=add(form,'button','Save routine');save.type='submit';
 form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity())return;if(end.value<=start.value){error.textContent='End time must be after start time.';return;}save.disabled=true;try{await taskClient.sync();const schedule={start:start.value,end:end.value,dailyLimit:Number(limit.value),reminders:notify.checked,revision:taskClient.state.chineseSchedule?.revision||0};const r=await fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'chinese-schedule',schedule})});if(!r.ok)throw Error(await r.text());const local=read('playlist-settings');local.chinese={...prefs,...schedule};write('playlist-settings',local);await taskClient.sync();d.close();render();}catch(e){error.textContent=e.message;}finally{save.disabled=false;}};d.showModal();
}

function selectChinese(id){
 const videos=editionVideos('chinese');if(!videos.some(v=>v.id===id))return;
 const selected=read('chinese-focus');if(selected[chineseDay]===id)return;
 selected[chineseDay]=id;write('chinese-focus',selected);
 const old=view.querySelector('.chinese-stage');if(!old){render();return;}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const positions=new Map([...old.querySelectorAll('.poster')].map(el=>[el.closest('[data-video-id]').dataset.videoId,el.getBoundingClientRect()]));
 const holder=document.createElement('div');chineseListening(videos,holder);const stage=holder.firstElementChild;stage.dataset.swapping='true';old.replaceWith(stage);for(const video of videos)refreshProgress(video.id);localizeChinese(stage);
 if(!reduced)for(const poster of stage.querySelectorAll('.poster')){const before=positions.get(poster.closest('[data-video-id]').dataset.videoId);if(!before)continue;const after=poster.getBoundingClientRect();if(!after.width||!after.height)continue;
  poster.animate([{transformOrigin:'top left',transform:`translate(${before.x-after.x}px,${before.y-after.y}px) scale(${before.width/after.width},${before.height/after.height})`,opacity:.65},{transformOrigin:'top left',transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
 }
 const primary=stage.querySelector('.chinese-feature .poster');primary?.focus({preventScroll:true});
}
function advanceChinese(id){
 if(currentRoute()!=='chinese')return;
 const videos=editionVideos('chinese'),selected=read('chinese-focus')[chineseDay]||videos.find(v=>!chineseWatched()[v.id])?.id||videos[0]?.id;
 if(selected!==id)return;
 const next=videos.find(v=>v.id!==id&&!chineseWatched()[v.id]);if(next)selectChinese(next.id);else render();
}
function chineseListening(videos,parent=view){
 if(!videos.length){add(parent,'p','No listening videos for this day.','empty');return;}
 const stored=read('chinese-focus')[chineseDay],current=videos.find(v=>v.id===stored)||videos.find(v=>!chineseWatched()[v.id])||videos[0];
 if(stored!==current.id){const focus=read('chinese-focus');focus[chineseDay]=current.id;write('chinese-focus',focus);}
 const stage=add(parent,'section',undefined,'chinese-stage');stage.setAttribute('aria-label','Listening desk');
 const focus=add(stage,'div',undefined,'chinese-feature');add(focus,'p','NOW LISTENING','eyebrow');videoCards(focus,[current],'',false);
 const rail=add(stage,'div',undefined,'chinese-next');add(rail,'h3','Up next');add(rail,'p','Choose a video to bring it into focus.','quiet');videoCards(rail,videos.filter(v=>v.id!==current.id),'All set for this session.',false);
 for(const card of stage.querySelectorAll('[data-video-id]')){card.querySelector('.poster').style.viewTransitionName='chinese-video-'+card.dataset.videoId;}
 for(const card of rail.querySelectorAll('[data-video-id]')){const poster=card.querySelector('.poster'),id=card.dataset.videoId;poster.onclick=()=>selectChinese(id);poster.setAttribute('aria-label','Listen next: '+videos.find(v=>v.id===id).title);poster.querySelector('span').textContent='↖ Listen next';}
}
function videoCards(parent, videos, empty, ordered = false) {
  if (!videos.length) { add(parent, 'p', empty, 'empty quiet'); return; }
  const grid = add(parent, ordered ? 'ol' : 'div', undefined, ordered ? 'queue' : 'cards');
  for (const [index, video] of videos.entries()) {
    const card = add(grid, ordered ? 'li' : 'article', undefined, 'card');
    card.dataset.videoId=video.id;
    card.dataset.originalOrder=String(index);
    card.style.setProperty('--card-delay', `${Math.min(index,8)*65}ms`);
    if (ordered) add(card, 'span', String(index + 1).padStart(2, '0'), 'queue-index').setAttribute('aria-hidden', 'true');
    const play = button(card, '', () => openVideo(video));
    play.className = 'poster';
    play.setAttribute('aria-label', 'Play ' + video.title);
    if (!video.url) {
      const img = add(play, 'img');
      img.loading = 'lazy';
      img.alt = '';
      img.src = 'https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg';
      img.onerror = () => img.remove();
    }
    add(play, 'span', video.url ? '▶ Local video' : '▶ Play');
    if(currentRoute()==='systems'&&video.duration){const seconds=video.duration;add(play,'span',seconds>=3600?Math.floor(seconds/3600)+'h '+Math.floor(seconds%3600/60)+'m':timeLabel(seconds),'concept-duration');}
    const body = add(card, 'div', undefined, 'body');
    const videoTitle=add(body, 'h3', currentRoute()==='systems'?(video.displayTitle||video.title):video.title);videoTitle.title=video.title;
    add(body, 'p', video.creator, 'quiet video-creator');
    if (video.note && currentRoute() === 'chinese') {
      const divider = video.note.lastIndexOf(' · ');
      if (divider >= 0) {
        add(body, 'p', video.note.slice(0, divider), 'listening-difficulty');
        add(body, 'p', video.note.slice(divider + 3), 'listening-cue');
      } else add(body, 'p', video.note, 'listening-cue');
    } else if (video.note) add(body, 'p', video.note);
    if (video.task) {
      const task = add(body, 'details', undefined, 'sprindi-task');
      add(task, 'summary', 'Your task');
      add(task, 'p', video.task);
    }
    progressIndicator(body, video);
    videoControls(add(body, 'div', undefined, 'actions'), video);
  }
}
function linux(content) {
  const box = add(view, 'article', undefined, 'lesson');
  add(box, 'h2', content.title);
  add(box, 'p', content.why, 'quiet');
  const steps = add(box, 'ol');
  for (const point of content.points) add(steps, 'li', point);
  add(box, 'p', content.exercise);
  const answer = add(box, 'details');
  add(answer, 'summary', 'Reveal the answer');
  add(answer, 'p', content.answer);
  add(box, 'p', 'Up next · ' + content.next, 'quiet');
  const done = read('lessons');
  button(box, done[content.id] ? '✓ Lesson complete' : 'Mark complete', () => {
    done[content.id] = !done[content.id];
    write('lessons', done);
    render();
  });
}
const newsShelves={ai:'today',stack:'today'};
let aiMutationQueue=Promise.resolve();
function aiManage(action,extra={},group='ai'){
 const run=async()=>{
  try{
   const response=await fetch(group==='stack'?'/api/stack-library':'/api/ai-library',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...extra}),signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw Error(response.status===404?'Restart daily-feed.service to enable playlist management.':await response.text());
   const key=group==='stack'?'stack':'aiRss';model[key]=await response.json();model.daily[group]=model[key].videos;
   view.querySelector('.app-error')?.remove();
   if([group,'home'].includes(currentRoute())&&!player.open&&!view.querySelector('form:focus-within'))render();
   return true;
  }catch(error){
   view.querySelector('.app-error')?.remove();const notice=add(view,'div',undefined,'app-error');notice.setAttribute('role','status');add(notice,'p',error.name==='TimeoutError'?'The playlist request timed out. Your watch progress is kept.':error.message);button(notice,'Retry action',()=>{notice.remove();void aiManage(action,extra,group)});button(notice,'Dismiss',()=>notice.remove());return false;
  }
 };
 const result=aiMutationQueue.then(run);aiMutationQueue=result.catch(()=>{});return result;
}

function aiStudio(group='ai'){
 const isStack=group==='stack',shelf=newsShelves[group],manage=(action,extra={})=>aiManage(action,extra,group);
 const rss=(isStack?model.stack:model.aiRss)||{},sources=rss.sources||(isStack?[{name:'Better Stack',handle:'betterstack',channelId:'UCkVfrGwV-iG9bSsgCbrNPxQ'}]:approvedAISources),watched=read('watched');
 const legacy=read(isStack?'stack-video-archive':'ai-archive');for(const video of [...(rss.archive||[]),...(rss.videos||[])])legacy[video.id]=video;write(isStack?'stack-video-archive':'ai-archive',legacy);
 const finished=[...new Map([...(rss.finished||[]),...Object.values(legacy).filter(v=>watched[v.id]&&!(rss.banned||[]).some(b=>b.id===v.id))].map(v=>[v.id,v])).values()];
 const finishedIds=new Set(finished.map(v=>v.id));
 const head=add(view,'header',undefined,'ai-studio-head');add(head,'p',isStack?'FRAMEWORKS / TOOLS / RELEASES':'TOOLS / AGENTS / EXPERIMENTS','eyebrow');add(head,'h1',isStack?'Stack & Dev News':'Your AI radar.');
 const tools=add(head,'div',undefined,'ai-studio-tools');button(tools,'Channels · '+sources.length,()=>{newsShelves[group]='channels';render()});
 const tabs=add(view,'nav',undefined,'ai-shelves');
 const today=(rss.videos||[]).filter(v=>!finishedIds.has(v.id));const queue=(rss.queue||[]).filter(v=>!finishedIds.has(v.id));
 for(const [key,title,count] of [['today','Today',today.length],['queue','Queue',queue.length],['finished','Finished',finished.length],['banned','Banned',(rss.banned||[]).length]]){const tab=button(tabs,`${title} · ${count}`,()=>{newsShelves[group]=key;render()});tab.setAttribute('aria-pressed',String(shelf===key))}
 if(!rss.managed){add(view,'p','Restart daily-feed.service to activate the new queue and controls.','empty quiet');return}
 const status=add(view,'p',`${sources.length} channels · Videos 4 minutes or longer · Published library · updated 4 Dec 2026`,'quiet ai-studio-status');
 if(shelf==='channels'){
 const form=add(view,'form',undefined,'ai-channel-form');const input=add(form,'input');input.placeholder='YouTube @handle or channel URL';input.required=true;input.setAttribute('aria-label','YouTube channel');const submit=add(form,'button','Add channel');submit.type='submit';form.onsubmit=async e=>{e.preventDefault();await manage('addChannel',{handle:input.value})};
 const list=add(view,'div',undefined,'ai-channel-list');for(const source of sources){const row=add(list,'div');const link=add(row,'a',source.name);link.href=source.channelId?'https://www.youtube.com/channel/'+source.channelId+'/videos':`https://www.youtube.com/@${source.handle}/videos`;link.target='_blank';link.rel='noopener';button(row,'Remove',()=>manage('removeChannel',{handle:source.handle}))}return;
 }
 const videos=shelf==='today'?today:shelf==='queue'?queue:shelf==='finished'?finished:rss.banned||[];
 const shelfHead=add(view,'div',undefined,'ai-shelf-heading');add(shelfHead,'h2',shelf==='today'?'Your picks':shelf==='queue'?'On your radar':shelf==='finished'?'Already explored':'Hidden from your feed');add(shelfHead,'span',String(videos.length).padStart(2,'0'),'quiet');
 const room=add(view,'section',undefined,'ai-library-grid');videoCards(room,videos.map(v=>({...v,group})),shelf==='today'?'Nothing scheduled. Choose a video from Queue.':shelf==='queue'?'No eligible uploads waiting. This is the published library. Add a video link to include another.':shelf==='finished'?'Finished videos will stay here.':'No banned videos.',false);
 for(const card of room.querySelectorAll('[data-video-id]')){const id=card.dataset.videoId;const actions=add(card,'div',undefined,'ai-card-tools');
 if(shelf==='banned')button(actions,'Restore',()=>manage('unban',{id}));
 else{if(shelf==='queue')button(actions,'Watch today',()=>manage('today',{id}));if(shelf==='today')button(actions,'Move to queue',()=>manage('queue',{id}));if(shelf==='finished')button(actions,'Watch again',async()=>{const w=read('watched');delete w[id];write('watched',w);await manage('unfinish',{id})});button(actions,'Ban video',()=>manage('ban',{id}))}
 }
}
function editionVideos(group) {
  const items = group === 'sprindi' ? (model.sprindi?.groups ?? []).flatMap(group => group.videos) : group === 'chinese' && model.chineseWeek?.days?.length
    ? (model.chineseWeek.days.find(day => day.day === chineseDay) ?? model.chineseWeek.days[0]).videos
    : (model.daily[group] || []);
  const selectedItems=group==='chinese'&&chineseSession()?items.filter(v=>chineseSession().chineseVideoIds.includes(v.id)):items;
  return selectedItems.slice(0, (group==='ai'||group==='stack')?Infinity:playlistPreferences(group).dailyLimit).flatMap(item => {
    if (!item || typeof item.title !== 'string') return [];
    const { id, title, creator, note, file, task } = item;
    const local = typeof file === 'string'
      ? model.local.find(video => video.id === group + '/' + file)
      : undefined;
    if (local) return [{ ...local, title, creator: creator ?? local.creator, note, task }];
    if (typeof id === 'string' && /^[\w-]{11}$/.test(id)) return [{ ...item, id, title, creator, note, task, ...(group==='chinese'?{group:'chinese',chineseSessionId:chineseSession()?.id}:{}) }];
    return [];
  });
}
let plannerDate=localDay(),followingToday=true;
let plannerPart=currentPart()||'morning',plannerPage=1,historyEnd=localDay(),plannerMobileView='plan',plannerFinishedPage=1;
let taskClient;
function refreshTodayProgress(){if(!view.querySelector('form:focus-within'))render();}
function plannerNotice(message){let note=view.querySelector('.planner-notice');if(!note){note=add(view,'p','','planner-notice');note.setAttribute('role','status')}note.textContent=message;}
function saveTask(task){if(!canPlanTask(taskClient.state.tasks,task)){plannerNotice('Four tasks is the daily limit. Delete or move a task before adding another.');return false;}if(task.sticker===undefined&&task.group)task={...task,sticker:uxStickerForGroup(task.group)};if(task.kind==='water'&&!task.template&&!task.archived&&taskClient.state.tasks.some(t=>t.id!==task.id&&!t.template&&!t.archived&&t.date===task.date&&t.kind==='water')){plannerNotice('Water is already planned for '+task.date+'.');return false;}if(task.video&&!task.template&&!task.archived&&taskClient.state.tasks.some(t=>t.id!==task.id&&!t.template&&!t.archived&&t.date===task.date&&t.video?.id===task.video.id)){plannerNotice('That video is already in the plan for '+task.date+'.');return false;}taskClient.save(task);if(currentRoute()==='home')render();return true;}
function videoGroup(video){
 const route=video.group||currentRoute();if(['discover','ai','agents','stack','systems','chinese','linux','sprindi'].includes(route))return route;
 if(model.chineseWeek?.days.some(d=>d.videos.some(v=>v.id===video.id)))return 'chinese';
 for(const key of ['discover','ai','agents','stack','sprindi'])if(model.daily[key]?.some?.(v=>v.id===video.id))return key;
 return 'systems';
}
function planVideo(video,group,date=localDay()){
 const existing=taskClient.state.tasks.find(t=>!t.template&&t.date===date&&t.video?.id===video.id&&!t.archived);if(existing)return existing;
 const task={id:crypto.randomUUID(),title:video.title,date,part:group==='chinese'?'evening':group==='systems'?'morning':'afternoon',minutes:video.duration?Math.ceil(video.duration/60):15,done:false,archived:false,group,video,sticker:uxStickerForGroup(group)};taskClient.save(task);return task;
}
function plannedTaskDone(task){return taskComplete(task);}
function togglePlannedTask(task){
 if(task.chineseDay&&!task.done&&!chineseSessionUnlocked(task)){openChineseTask(task);return;}
 const value=!taskComplete(task);saveTask({...task,done:value,...(task.chineseDay?{chineseWatched:value?[...task.chineseVideoIds]:[]}:{}),...(task.kind==='water'?{count:value?task.target:0}:{}),...(task.video?{savedPercent:value?100:0}:{})});
 if(task.chineseDay){const watched=read('watched');for(const id of task.chineseVideoIds){if(value)watched[id]=true;else delete watched[id];}write('watched',watched);}
 if(task.video){const watched=read('watched');if(value)watched[task.video.id]=true;else delete watched[task.video.id];write('watched',watched);refreshProgress(task.video.id);if(['ai','stack'].includes(task.group)&&isManagedNewsVideo(task.video.id,task.group))void aiManage(value?'finish':'unfinish',{id:task.video.id},task.group);}
}
function studioInput(parent,label,value='',options={}){
 const wrap=add(parent,'label',undefined,options.className||'studio-field');add(wrap,'span',label);const input=add(wrap,options.area?'textarea':'input');if(!options.area)input.type=options.type||'text';input.value=value??'';input.setAttribute('aria-label',label);input.maxLength=options.max||240;if(options.required)input.required=true;if(options.placeholder)input.placeholder=options.placeholder;if(options.type==='number'){input.min=0;input.max=20000;input.step='any';}return input;
}
function trainingEditor(parent,initial={}){
 let state={focus:'',location:'',notes:'',exercises:[],...structuredClone(initial)};const studio=add(parent,'section',undefined,'training-studio');const mast=add(studio,'header',undefined,'studio-mast');add(mast,'span','↟','studio-mark');const label=add(mast,'div');add(label,'h3','Your session, your rules.');const summary=add(label,'p');
 const pair=add(studio,'div',undefined,'task-form-pair');const focus=studioInput(pair,'Session focus',state.focus,{max:160,placeholder:'Strength, swimming, a long walk…'}),location=studioInput(pair,'Location / equipment',state.location,{max:160});const list=add(studio,'div',undefined,'exercise-list');let refs=[],activeExercise=0;
 const read=()=>({focus:focus.value,location:location.value,notes:notes.value,exercises:refs.map(r=>({id:r.id,name:r.name.value,rest:r.rest.value,notes:r.notes.value,sets:r.sets.map(s=>({id:s.id,reps:s.reps.value,load:s.load.value,actual:s.actual.value,done:s.done.checked}))}))});
 const update=()=>{const s=trainingSummary({training:{exercises:refs.map(r=>({sets:r.sets.map(s=>({done:s.done.checked}))}))}});summary.textContent=s.exercises+(s.exercises===1?' exercise':' exercises')+' · '+s.done+' / '+s.sets+' sets logged';};
 const draw=()=>{list.replaceChildren();refs=[];for(const [index,e] of state.exercises.entries()){
  const card=add(list,'details',undefined,'exercise-card');card.open=index===activeExercise;card.ontoggle=()=>{if(card.open)activeExercise=index;};const header=add(card,'summary');add(header,'span',String(index+1).padStart(2,'0'));const heading=add(header,'strong',e.name||'Name your exercise');add(header,'small',e.sets.length+' sets');
  const body=add(card,'div',undefined,'exercise-body');const name=studioInput(body,'Exercise '+(index+1)+' name',e.name,{required:true,placeholder:'Any movement you want'});name.oninput=()=>{heading.textContent=name.value||'Name your exercise';};const rest=studioInput(body,'Rest / pacing '+(index+1),e.rest,{max:100,placeholder:'90 sec, easy pace, as needed…'});
  const setHead=add(body,'div',undefined,'set-grid set-grid-head');for(const text of ['Done','Target','Load','Actual',''])add(setHead,'span',text);const sets=[];
  for(const [si,set] of e.sets.entries()){
   const row=add(body,'div',undefined,'set-grid');const doneLabel=add(row,'label',undefined,'set-check');const check=add(doneLabel,'input');check.type='checkbox';check.checked=set.done;check.setAttribute('aria-label','Exercise '+(index+1)+' set '+(si+1)+' complete');add(doneLabel,'span',String(si+1));
   const value=(label,value,placeholder,max=100)=>{const input=add(row,'input');input.value=value||'';input.placeholder=placeholder;input.maxLength=max;input.setAttribute('aria-label','Exercise '+(index+1)+' set '+(si+1)+' '+label);return input;};
   const reps=value('target',set.reps,'Reps / time'),load=value('load',set.load,'Optional'),actual=value('actual',set.actual,'What you did',200);const remove=button(row,'×',()=>{state=read();state.exercises[index].sets.splice(si,1);draw();});remove.setAttribute('aria-label','Remove exercise '+(index+1)+' set '+(si+1));sets.push({id:set.id,reps,load,actual,done:check});check.onchange=update;
  }
  const setAdd=button(body,'＋ Add set',()=>{state=read();activeExercise=index;state.exercises[index].sets.push({id:crypto.randomUUID(),reps:'',load:'',actual:'',done:false});draw();});setAdd.className='studio-text-button';setAdd.disabled=e.sets.length>=20;
  const note=studioInput(body,'Exercise '+(index+1)+' notes',e.notes,{area:true,max:1200,placeholder:'Technique, variations, anything to remember…'});const actions=add(body,'div',undefined,'studio-row-actions');const up=button(actions,'Move up',()=>{state=read();[state.exercises[index-1],state.exercises[index]]=[state.exercises[index],state.exercises[index-1]];draw();});up.disabled=index===0;button(actions,'Remove exercise',()=>{state=read();state.exercises.splice(index,1);draw();});refs.push({id:e.id,name,rest,notes:note,sets});
 }update();};
 const addExercise=button(studio,'＋ Add exercise',()=>{if(refs.length>=30)return;state=read();activeExercise=state.exercises.length;state.exercises.push({id:crypto.randomUUID(),name:'',rest:'',notes:'',sets:[{id:crypto.randomUUID(),reps:'',load:'',actual:'',done:false}]});draw();refs.at(-1)?.name.focus();});addExercise.className='studio-add';
 const notes=studioInput(studio,'Session notes',state.notes,{area:true,max:4000,placeholder:'Warm-up, goals, how it felt, what to change next time…'});draw();return {read,root:studio};
}
function mealEditor(parent,initial={}){
 let state={slot:'custom',time:'',prep:'',notes:'',items:[],...structuredClone(initial)};const studio=add(parent,'section',undefined,'meal-studio');const mast=add(studio,'header',undefined,'studio-mast');const plate=add(mast,'span',undefined,'studio-plate');plate.setAttribute('aria-hidden','true');const label=add(mast,'div');add(label,'h3','A meal worth making space for.');const summary=add(label,'p');
 const pair=add(studio,'div',undefined,'task-form-pair');const slotLabel=add(pair,'label',undefined,'studio-field');add(slotLabel,'span','Meal type');const slot=add(slotLabel,'select');slot.setAttribute('aria-label','Meal type');for(const [id,text] of [['breakfast','Breakfast'],['lunch','Lunch'],['dinner','Dinner'],['snack','Snack'],['custom','My own meal']]){const o=add(slot,'option',text);o.value=id;}slot.value=state.slot;const time=studioInput(pair,'Meal time · optional',state.time,{type:'time'});const prep=studioInput(studio,'Preparation / where from',state.prep,{max:160,placeholder:'Cook, order, pack it for later…'});const list=add(studio,'div',undefined,'food-list');let refs=[];
 const read=()=>({slot:slot.value,time:time.value,prep:prep.value,notes:notes.value,items:refs.map(r=>({id:r.id,name:r.name.value,portion:r.portion.value,actual:r.actual.value,done:r.done.checked,energy:r.energy.value===''?'':Number(r.energy.value),protein:r.protein.value===''?'':Number(r.protein.value)}))});
 const update=()=>{const r=mealSummary({meal:{items:refs.map(r=>({done:r.done.checked,energy:r.energy.value===''?'':Number(r.energy.value),protein:r.protein.value===''?'':Number(r.protein.value)}))}});summary.textContent=r.items+' foods · '+r.eaten+' logged'+(r.energyKnown?' · '+r.energy+' kcal ('+r.energyKnown+'/'+r.items+' entered)':'')+(r.proteinKnown?' · '+r.protein+' g protein ('+r.proteinKnown+'/'+r.items+' entered)':'');};
 const draw=()=>{list.replaceChildren();refs=[];for(const [index,item] of state.items.entries()){
  const row=add(list,'article',undefined,'food-card');const head=add(row,'div',undefined,'food-card-head');const checkLabel=add(head,'label',undefined,'food-check');const done=add(checkLabel,'input');done.type='checkbox';done.checked=item.done;done.setAttribute('aria-label','Food '+(index+1)+' logged');add(checkLabel,'span','Logged');const remove=button(head,'×',()=>{state=read();state.items.splice(index,1);draw();});remove.setAttribute('aria-label','Remove food '+(index+1));
  const name=studioInput(row,'Food '+(index+1),item.name,{required:true,placeholder:'Add any food or ingredient'});const portions=add(row,'div',undefined,'task-form-pair');const portion=studioInput(portions,'Planned portion '+(index+1),item.portion,{max:200,placeholder:'2 eggs, a bowl, 150 g…'}),actual=studioInput(portions,'Actual portion '+(index+1),item.actual,{max:200,placeholder:'Optional · what you ate'});
  const nutrition=add(row,'details',undefined,'food-nutrition');add(nutrition,'summary','Nutrition · optional');const values=add(nutrition,'div',undefined,'task-form-pair');const energy=studioInput(values,'Food '+(index+1)+' calories · kcal',item.energy,{type:'number'}),protein=studioInput(values,'Food '+(index+1)+' protein · grams',item.protein,{type:'number'});add(nutrition,'p','Enter values for this planned portion. Blank stays unknown; totals use entered values only.','studio-hint');refs.push({id:item.id,name,portion,actual,done,energy,protein});done.onchange=energy.oninput=protein.oninput=update;
 }update();};
 const addFood=button(studio,'＋ Add food',()=>{if(refs.length>=40)return;state=read();state.items.push({id:crypto.randomUUID(),name:'',portion:'',actual:'',energy:'',protein:'',done:false});draw();refs.at(-1)?.name.focus();});addFood.className='studio-add';const notes=studioInput(studio,'Meal notes',state.notes,{area:true,max:4000,placeholder:'Recipe, substitutions, shopping, how it went…'});draw();return {read,root:studio};
}
function chooseTaskType(part=plannerPart,seed='',date=plannerDate){
 const dialog=plannerDialog('Add a task','What belongs in your day?');add(dialog,'p',plannerDateLabel(date)+' · '+DAY_PARTS.find(p=>p.id===part).name,'composer-context');const choices=add(dialog,'div',undefined,'task-type-choices');for(const [icon,title,copy,action] of [['▶','Video','From any playlist',()=>chooseVideos({part,date})],['▧','Saved task','Your repeatable plans',()=>savedTaskLibrary({part,date})],['✎','Other','Make it your own',()=>editTask({...newPlannedTask(part),date,title:seed})]]){const b=button(choices,'',()=>{dialog.close();action();});b.setAttribute('aria-label',title);add(b,'span',icon,'composer-icon');add(b,'strong',title);add(b,'small',copy);}dialog.showModal();
}
function savedTaskLibrary({part=plannerPart,kind,date=plannerDate}={}){
 const dialog=plannerDialog('Saved tasks','Keep a good plan close.');const tools=add(dialog,'div',undefined,'saved-task-tools');const search=add(tools,'input');search.type='search';search.placeholder='Find a saved task…';search.setAttribute('aria-label','Search saved tasks');button(tools,'＋ Save new task',()=>{dialog.close();editTask({...newPlannedTask(part,kind||'task'),date,template:true});});const list=add(dialog,'div',undefined,'saved-task-list');
 const draw=()=>{list.replaceChildren();const templates=taskClient.state.tasks.filter(t=>t.template&&!t.idea&&!t.routineSteps&&!t.archived&&(!kind||t.kind===kind)&&t.title.toLowerCase().includes(search.value.toLowerCase()));if(!templates.length){add(list,'p','Save a task, session or meal once. Choose a date each time you use it.','planner-dialog-empty');}for(const t of templates){const row=add(list,'article',undefined,'saved-task-card');const copy=add(row,'div');add(copy,'span',t.kind==='training'?'TRAINING':t.kind==='meal'?'MEAL':t.video?'VIDEO':'YOUR TEMPLATE','eyebrow');add(copy,'h3',t.title);add(copy,'p',t.kind==='training'?trainingSummary(t).exercises+' exercises':t.kind==='meal'?mealSummary(t).items+' foods':t.minutes+' min');const actions=add(row,'div');button(actions,'Use task',()=>{dialog.close();editTask(instantiateTask(t,date,part));});button(actions,'Edit saved task',()=>{dialog.close();editTask(t);});}};search.oninput=draw;draw();
 const removed=taskClient.state.tasks.filter(t=>t.template&&t.archived);if(removed.length){const archived=add(dialog,'details',undefined,'horizon-more');add(archived,'summary','Removed saved tasks · '+removed.length);for(const t of removed){const row=add(archived,'div',undefined,'horizon-done-row');add(row,'span',t.title);button(row,'Restore',()=>{saveTask({...t,archived:false});dialog.close();savedTaskLibrary({part,kind,date});});}}
 dialog.showModal();
}
function editTask(task={id:crypto.randomUUID(),title:'',date:plannerDate,part:currentPart()||'morning',minutes:25,done:false,archived:false}){
 task=structuredClone(task);const exists=taskClient.state.tasks.some(t=>t.id===task.id);
 const dialog=add(document.body,'dialog',undefined,'task-editor day-task-editor');dialog.setAttribute('aria-label',task.milestone?(exists?'Edit deadline':'Add deadline'):(exists?'Edit task':'Add task'));const head=add(dialog,'header');add(head,'h2',task.template?'A plan to keep.':task.milestone?'A date to remember.':exists?'Make it fit your day.':'What matters next?');button(head,'✕',()=>dialog.close()).setAttribute('aria-label','Close task editor');
 const form=add(dialog,'form',undefined,'task-edit-form');form.noValidate=true;const quickSave=button(head,'Save',()=>form.requestSubmit());quickSave.setAttribute('aria-label','Save task details');quickSave.className='task-quick-save';head.insertBefore(quickSave,head.querySelector('button'));
 const field=(label,type,value,optional=false,parent=form)=>{const l=add(parent,'label');add(l,'span',label);const i=add(l,'input');i.type=type;i.value=value??'';i.required=!optional;return i};
 const title=field('Name','text',task.title.slice(0,240));title.maxLength=240;title.placeholder='An assignment, an idea, a personal goal…';
 const generalNotes=studioInput(form,'Notes',task.notes||'',{area:true,max:6000,placeholder:'The details that matter to you…'});
 const categoryLabel=add(form,'label');add(categoryLabel,'span','Category');const kind=add(categoryLabel,'select');kind.setAttribute('aria-label','Task category');for(const [value,text] of [['task','Task'],['training','Training'],['meal','Meal'],['water','Water']]){const o=add(kind,'option',text);o.value=value;}kind.value=task.kind||'task';categoryLabel.hidden=!!task.video;
 const waterFields=add(form,'div',undefined,'task-form-pair');const count=field('Glasses logged','number',task.count||0,false,waterFields);count.min=0;count.max=100;const target=field('Your daily goal · glasses','number',task.target||8,false,waterFields);target.min=1;target.max=100;
 const toggle=add(form,'label',undefined,'deadline-only-toggle');const milestone=add(toggle,'input');milestone.type='checkbox';milestone.checked=!!task.milestone;add(toggle,'span','Deadline only · no work scheduled yet');
 const planned=add(form,'div',undefined,'task-form-pair');const day=field('Plan for','date',task.date,false,planned);
 const partLabel=add(planned,'label');add(partLabel,'span','Part of the day');const part=add(partLabel,'select');part.setAttribute('aria-label','Part of the day');for(const p of DAY_PARTS){const option=add(part,'option',p.name+' · '+p.start+'–'+p.end);option.value=p.id;}part.value=taskPart(task);
 const minutes=field(task.video?'Fallback estimate · minutes':'Estimated minutes','number',task.minutes||25);minutes.min=1;minutes.max=720;
 const detailsHost=add(form,'div',undefined,'task-domain-details');let training=null,meal=null;
 const renderDomain=()=>{if(training)task.training=training.read();if(meal)task.meal=meal.read();detailsHost.replaceChildren();training=meal=null;if(kind.value==='training')training=trainingEditor(detailsHost,task.training);if(kind.value==='meal')meal=mealEditor(detailsHost,task.meal||{slot:['breakfast','lunch','dinner','snack'].includes(task.title.toLowerCase())?task.title.toLowerCase():'custom'});};renderDomain();
 const planOptions=add(form,'details',undefined,'task-plan-options');add(planOptions,'summary','Schedule & options');const optionFields=add(planOptions,'div',undefined,'task-option-fields');optionFields.append(categoryLabel,minutes.closest('label'),toggle,generalNotes.closest('label'));
 const deadlineOptions=add(form,'details',undefined,'task-deadline-options');add(deadlineOptions,'summary','Add a deadline');deadlineOptions.open=!!task.dueDate||!!task.milestone;const deadline=add(deadlineOptions,'fieldset',undefined,'task-deadline-fields');add(deadline,'legend','Deadline');const due=add(deadline,'div',undefined,'task-form-pair');const dueDate=field('Due date','date',task.dueDate,true,due);const dueTime=field('Time · optional','time',task.dueTime,true,due);
 const reminderLabel=add(deadline,'label',undefined,'reminder-toggle');const remind=add(reminderLabel,'input');remind.type='checkbox';remind.checked=!!task.remindAt||!exists||!task.dueDate;add(reminderLabel,'span','Remind me');const remindAt=field('Reminder · China time','datetime-local',task.remindAt||'',true,deadline);let reminderEdited=!!task.remindAt;remindAt.oninput=()=>{reminderEdited=true;};const fillReminder=()=>{if(!reminderEdited&&dueDate.value)remindAt.value=defaultTaskReminder(dueDate.value,dueTime.value);reminderLabel.hidden=remindAt.closest('label').hidden=!dueDate.value||!!task.template;remindAt.disabled=!remind.checked||!dueDate.value||!!task.template;remindAt.required=remind.checked&&!!dueDate.value&&!task.template;};dueDate.onchange=dueTime.onchange=fillReminder;remind.onchange=fillReminder;fillReminder();
 add(deadline,'p','A deadline is separate from the day you choose to work on it.','quiet');
 const update=()=>{dialog.dataset.kind=kind.value;planOptions.open=!['training','meal'].includes(kind.value);head.querySelector('h2').textContent=task.template?'A plan to keep.':task.milestone?'A date to remember.':kind.value==='training'?'Build your session.':kind.value==='meal'?'Make it yours.':exists?'Make it fit your day.':'What matters next?';const water=kind.value==='water';day.disabled=part.disabled=milestone.checked;minutes.disabled=milestone.checked||water;planned.hidden=milestone.checked||!!task.template;minutes.closest('label').hidden=milestone.checked||water;categoryLabel.hidden=!!task.video||milestone.checked;waterFields.hidden=!water||milestone.checked;count.disabled=target.disabled=!water||milestone.checked;partLabel.hidden=water;toggle.hidden=water||!!task.template;deadlineOptions.hidden=water||!!task.template;if(milestone.checked)deadlineOptions.open=true;dueDate.required=milestone.checked;generalNotes.closest('label').hidden=['training','meal'].includes(kind.value);detailsHost.hidden=milestone.checked;for(const input of detailsHost.querySelectorAll('input,textarea,select'))input.disabled=milestone.checked;fillReminder();};milestone.onchange=update;kind.onchange=()=>{renderDomain();update();};update();
 const reuseLabel=add(form,'label',undefined,'save-reusable-toggle');const reuse=add(reuseLabel,'input');reuse.type='checkbox';add(reuseLabel,'span','Also save as a reusable task');reuseLabel.hidden=!!task.template||!!task.milestone;milestone.onchange=()=>{update();reuseLabel.hidden=!!task.template||milestone.checked;};if(task.sourceTemplate)add(form,'p','This is a fresh copy. The original plan stays separate.','studio-hint');
 const range=!task.template&&!task.milestone?uxScheduleFields(form,task,minutes):null;
 const status=add(form,'p','','task-form-status');status.setAttribute('role','status');add(form,'p','China time · date-only deadlines last until the end of that day.','task-timezone');const submit=add(form,'button',task.template?(exists?'Save template changes':'Save task template'):exists?'Save changes':task.milestone?'Add deadline':'Add task');submit.type='submit';
 form.onsubmit=e=>{e.preventDefault();for(const field of form.querySelectorAll(':invalid')){let details=field.closest('details');while(details){details.open=true;details=details.parentElement.closest('details');}}if(!form.reportValidity())return;if(!title.value.trim()){status.textContent='Give it a name first.';return;}if(dueTime.value&&!dueDate.value){status.textContent='Choose a due date for that time.';return;}
 if(!task.template&&dueDate.value&&remind.checked&&remindAt.value&&Date.parse(remindAt.value+':00+08:00')>deadlineState({dueDate:dueDate.value,dueTime:dueTime.value}).at){status.textContent='Choose a reminder at or before the deadline.';return;}
 const draft={...task,...(range?range.read():{}),notes:generalNotes.value,training:!milestone.checked&&kind.value==='training'?training.read():undefined,meal:!milestone.checked&&kind.value==='meal'?meal.read():undefined,remindAt:!task.template&&dueDate.value&&remind.checked?remindAt.value:'',title:title.value.trim(),date:day.value||plannerDate,part:part.value,kind:milestone.checked?'task':kind.value,minutes:milestone.checked||kind.value==='water'?0:Number(minutes.value),...(kind.value==='water'&&!milestone.checked?{count:Number(count.value),target:Number(target.value),done:Number(count.value)>=Number(target.value)}:{}),milestone:milestone.checked,dueDate:task.template?'':dueDate.value,dueTime:!task.template&&dueDate.value?dueTime.value:''};const saved=saveTask(draft);if(saved){if(reuse.checked&&!task.template&&!task.milestone)saveTask(reusableTask(draft));dialog.close();}else status.textContent='That video or water log is already scheduled for this date. Choose another date.';};
 if(exists)button(form,'Delete permanently',()=>{dialog.close();void uxDeleteTask(task);}).className='remove-deadline';
 dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();title.focus();
}
function choosePlanDate(date){plannerDate=date;followingToday=date===localDay();plannerPage=1;render();}
function newPlannedTask(part=plannerPart,kind='task',title=''){return {id:crypto.randomUUID(),title,date:plannerDate,part,kind,minutes:kind==='water'?0:kind==='training'?45:kind==='meal'?20:25,done:false,archived:false,...(kind==='water'?{count:0,target:8}:{})};}
function plannerDateLabel(date,options={weekday:'long',month:'short',day:'numeric'}){return new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',...options}).format(new Date(date+'T12:00:00+08:00'));}
function plannerDialog(name,title){const dialog=add(document.body,'dialog',undefined,'task-editor planner-dialog');dialog.setAttribute('aria-label',name);const head=add(dialog,'header');add(head,'h2',title);button(head,'✕',()=>dialog.close()).setAttribute('aria-label','Close '+name.toLowerCase());dialog.addEventListener('close',()=>dialog.remove());return dialog;}
function chooseVideos({part=plannerPart,date=plannerDate}={}){
 const dialog=plannerDialog('Choose videos','Every playlist. Your choice.');const sourceTools=add(dialog,'div',undefined,'video-source-tools');button(sourceTools,'My library',()=>{}).setAttribute('aria-pressed','true');button(sourceTools,'Search YouTube',()=>{dialog.close();openYouTubeSearchDialog({date,part});});dialog.classList.add('video-library-dialog');const controls=add(dialog,'div',undefined,'video-library-controls');const search=add(controls,'input');search.type='search';search.placeholder='Search titles or channels…';search.setAttribute('aria-label','Search all playlist videos');const filter=add(controls,'select');filter.setAttribute('aria-label','Video playlist');const catalog=playlistCatalog(model);for(const id of ['all','ai','stack','systems','chinese']){const o=add(filter,'option',id==='all'?'All playlists':sections[id]?.[0]||id);o.value=id;}
 const meta=add(dialog,'p','','studio-hint');const list=add(dialog,'div',undefined,'full-video-library');const pager=add(dialog,'div',undefined,'life-pagination');let page=1;
 const draw=()=>{list.replaceChildren();pager.replaceChildren();const q=search.value.trim().toLowerCase(),items=catalog.filter(x=>(filter.value==='all'||x.group===filter.value||x.playlistId===filter.value)&&[x.video.title,x.video.creator].join(' ').toLowerCase().includes(q));const pages=Math.max(1,Math.ceil(items.length/6));page=Math.min(page,pages);meta.textContent=items.length+' video'+(items.length===1?'':'s')+' · '+plannerDateLabel(date);if(!items.length)add(list,'p','No videos here yet. Try another playlist or search.','planner-dialog-empty');
 for(const {group,video,playlistName} of items.slice((page-1)*6,page*6)){const row=add(list,'article');if(!video.url){const img=add(row,'img');img.src='https://i.ytimg.com/vi/'+video.id+'/mqdefault.jpg';img.alt='';img.loading='lazy';}else add(row,'span','▶','local-video-symbol');const copy=add(row,'div');add(copy,'strong',video.displayTitle||video.title);add(copy,'small',(playlistName||sections[group]?.[0]||group)+(video.creator?' · '+video.creator:''));const existing=taskClient.state.tasks.some(t=>!t.template&&!t.archived&&t.date===date&&t.video?.id===video.id);const b=button(row,existing?'Scheduled':'Choose',()=>{dialog.close();editTask({...newPlannedTask(part),date,title:video.title,group,video,minutes:video.duration?Math.ceil(video.duration/60):15});});b.disabled=existing;b.setAttribute('aria-label',(existing?'Already scheduled ':'Choose ')+video.title);}
 if(pages>1){const previous=button(pager,'Previous',()=>{page--;draw();});previous.disabled=page===1;add(pager,'span',page+' / '+pages);const next=button(pager,'Next',()=>{page++;draw();});next.disabled=page===pages;}};search.oninput=filter.onchange=()=>{page=1;draw();};draw();dialog.showModal();search.focus();
}
const youtubeSearchRoots=new Map();
const youtubeClient=createYouTubeSearchClient({onChange:()=>{for(const [root,draw] of youtubeSearchRoots){if(root.isConnected)draw();else youtubeSearchRoots.delete(root);}}});
const videoAreas=['ai','stack','systems','chinese'];
function isManagedNewsVideo(id,group='ai'){const rss=group==='stack'?model?.stack:model?.aiRss;return !!rss?.managed&&[...(rss.archive||[]),...(rss.videos||[]),...(rss.queue||[]),...(rss.finished||[])].some(v=>v.id===id);}
function youtubeDurationLabel(seconds){return seconds>=3600?Math.floor(seconds/3600)+':'+String(Math.floor(seconds%3600/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'):timeLabel(seconds);}
function youtubeToast(message,action){document.getElementById('youtube-toast')?.remove();const toast=add(document.body,'div',undefined,'youtube-toast');toast.id='youtube-toast';toast.setAttribute('role','status');add(toast,'span',message);if(action)button(toast,action.label,()=>{toast.remove();action.run();});button(toast,'×',()=>toast.remove()).setAttribute('aria-label','Dismiss video message');setTimeout(()=>toast.remove(),10000);}
function openYouTubeSearchDialog(context={}){const dialog=plannerDialog('Search YouTube','Find your next good watch.');dialog.classList.add('youtube-search-dialog');renderYouTubeSearch(dialog,{...context,dialog});dialog.showModal();}
function scheduleYouTubeVideo(video,context={}){
 const dialog=plannerDialog('Plan this video','Make room for this one.');const copy=add(dialog,'div',undefined,'youtube-picked-video');const img=add(copy,'img');img.src='https://i.ytimg.com/vi/'+video.id+'/mqdefault.jpg';img.alt='';const text=add(copy,'div');add(text,'h3',video.title);add(text,'p',video.creator+' · '+youtubeDurationLabel(video.duration));
 const form=add(dialog,'form',undefined,'task-edit-form');const date=studioInput(form,'Plan date',context.date||plannerDate,{type:'date',required:true});const pair=add(form,'div',undefined,'task-form-pair');const areaLabel=add(pair,'label');add(areaLabel,'span','Learning area');const area=add(areaLabel,'select');area.setAttribute('aria-label','Video learning area');for(const group of videoAreas){const o=add(area,'option',sections[group][0]);o.value=group;}area.value=context.group||'systems';const partLabel=add(pair,'label');add(partLabel,'span','Part of the day');const part=add(partLabel,'select');part.setAttribute('aria-label','Video day section');for(const p of DAY_PARTS){const o=add(part,'option',p.name+' · '+p.start+'–'+p.end);o.value=p.id;}part.value=context.part||plannerPart;
 const status=add(form,'p','','task-form-status');status.setAttribute('role','status');const next=add(form,'button','Continue to task details');next.type='submit';form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const exists=taskClient.state.tasks.some(t=>!t.template&&!t.archived&&t.date===date.value&&t.video?.id===video.id);if(exists){status.textContent='This video is already scheduled for that date.';return;}dialog.close();editTask({...newPlannedTask(part.value),date:date.value,group:area.value,title:video.title,notes:'',minutes:Math.min(720,Math.ceil((video.duration||900)/60)),video:{...video,group:area.value}});};dialog.showModal();
}
function addYouTubeToPlaylist(video,context={}){
 const dialog=plannerDialog('Add video to playlist','Give it a place.');add(dialog,'p',video.title,'quiet');const form=add(dialog,'form',undefined,'task-edit-form');const label=add(form,'label');add(label,'span','Playlist');const group=add(label,'select');group.setAttribute('aria-label','Destination playlist');for(const area of videoAreas){const o=add(group,'option',sections[area][0]);o.value=area;}group.value=context.group||'systems';const dayLabel=add(form,'label');add(dayLabel,'span','Chinese listening day');const day=add(dayLabel,'select');day.setAttribute('aria-label','Chinese listening day');for(let i=1;i<=model.chineseWeek.days.length;i++){const o=add(day,'option','Day '+i);o.value=String(i);}day.value=String(chineseDay);const status=add(form,'p','','studio-hint');status.setAttribute('role','status');const save=add(form,'button','Add to playlist');save.type='submit';const key=()=>group.value+':'+(group.value==='chinese'?day.value:'')+':'+video.id;const update=()=>{dayLabel.hidden=group.value!=='chinese';const stored=read('video-shelves')[key()];save.disabled=!!stored&&!stored.archived;status.textContent=save.disabled?'Already in this playlist.':'Appears under Your additions. It won’t change the curated feed or schedule a task.';};group.onchange=day.onchange=update;update();form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const items=read('video-shelves');items[key()]={...video,group:group.value,...(group.value==='chinese'?{day:Number(day.value)}:{}),archived:false};write('video-shelves',items);const route=group.value,d=day.value;dialog.close();youtubeToast('Added to '+sections[route][0]+(route==='chinese'?' · Day '+d:''),{label:'Open playlist',run:()=>{if(route==='chinese'){chineseDay=Number(d);write('chinese-day',{day:chineseDay});chineseFocusMode=false;}location.hash='#'+route;render();}});if(currentRoute()===route)render();};dialog.showModal();
}
function youtubeAddOptions(video,context={}){const dialog=plannerDialog('Use this video','Your next move.');add(dialog,'p',video.title,'quiet');const choices=add(dialog,'div',undefined,'youtube-use-choices');button(choices,'Plan a task',()=>{dialog.close();scheduleYouTubeVideo(video,context);});button(choices,'Add to a playlist',()=>{dialog.close();addYouTubeToPlaylist(video,context);});dialog.showModal();}
function previewYouTubeVideo(video,context={}){
 openVideo({...video,group:context.group||'systems'});const actions=document.getElementById('player-actions');actions.querySelector('[aria-label^="Add "]')?.remove();button(actions,'Plan this video',()=>{player.close();scheduleYouTubeVideo(video,context);});button(actions,'Add to playlist',()=>{player.close();addYouTubeToPlaylist(video,context);});
}
function renderYouTubeSearch(parent,context={}){
 const root=add(parent,'section',undefined,'youtube-search-view');add(root,'h1','Find a video');add(root,'p','Search the included library or paste a YouTube link.','quiet');
 const form=add(root,'form',undefined,'ux-form');const query=studioInput(form,'Video title or YouTube link','',{required:true,placeholder:'Search, or paste https://youtu.be/…'});const go=add(form,'button','Search / add link','ux-primary');go.type='submit';const result=add(root,'section');
 form.onsubmit=e=>{e.preventDefault();result.replaceChildren();const value=query.value.trim();let id;
 try{const u=new URL(value);if(['youtube.com','www.youtube.com','m.youtube.com','youtu.be','www.youtu.be'].includes(u.hostname)){id=u.hostname.endsWith('youtu.be')?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed)\/([-\w]{11})/)?.[1];}}catch{}
 const all=window.lifePilot.videos();const found=id&&/^[-\w]{11}$/.test(id)?[all.find(v=>v.id===id)||{id,title:'YouTube video',creator:'',duration:0}]:all.filter(v=>(v.title+' '+v.creator).toLowerCase().includes(value.toLowerCase())).slice(0,30);
 if(!found.length)add(result,'p','No matching video in the included library. Search YouTube below, then paste the video link here.');
 const external=add(result,'a','Search on YouTube');external.href='https://www.youtube.com/results?search_query='+encodeURIComponent(value);external.target='_blank';external.rel='noopener noreferrer';
 for(const v of found){const row=add(result,'article',undefined,'ux-learning-video');const copy=add(row,'div');add(copy,'h3',v.title);add(copy,'p',v.creator||'YouTube');button(row,'Preview',()=>previewYouTubeVideo(v,context));button(row,'Add to plan',()=>scheduleYouTubeVideo(v,context));button(row,'Save',()=>{const saved=read('saved');saved[v.id]={...v,source:'youtube-link'};write('saved',saved);youtubeToast('Video saved on this phone.');});}
 };
}
function renderPersonalVideoShelves(){
 const group=currentRoute();if(!videoAreas.includes(group)||group==='chinese'&&chineseFocusMode)return;const entries=Object.entries(read('video-shelves')).filter(([,v])=>v.group===group&&(group!=='chinese'||v.day===chineseDay));if(!entries.length)return;const active=entries.filter(([,v])=>!v.archived);if(active.length){const section=add(view,'section',undefined,'personal-video-shelf');const h=add(section,'header');add(h,'h2','Your additions');add(h,'p','Picked by you.','quiet');videoCards(section,active.map(([,v])=>v),'');for(const card of section.querySelectorAll('[data-video-id]')){const id=card.dataset.videoId,key=active.find(([,v])=>v.id===id)?.[0];const actions=card.querySelector('.actions')||card;button(actions,'Remove from playlist',()=>{const items=read('video-shelves');items[key]={...items[key],archived:true};write('video-shelves',items);render();youtubeToast('Removed from this playlist.',{label:'Undo',run:()=>{const latest=read('video-shelves');latest[key]={...latest[key],archived:false};write('video-shelves',latest);render();}});});}}
 const removed=entries.filter(([,v])=>v.archived);if(removed.length){const list=add(view,'details',undefined,'personal-shelf-removed');add(list,'summary','Removed additions · '+removed.length);for(const [key,v] of removed){const row=add(list,'div');add(row,'span',v.title);button(row,'Restore',()=>{const items=read('video-shelves');items[key]={...items[key],archived:false};write('video-shelves',items);render();});}}
}
const googlePCSteps={};const googlePCAssets={};
const googleGuidePositions={};
const googleBitmapCache=new Map();
async function googleScreenshotCanvas(parent,shot){
 const asset=googlePCAssets[shot.image],frame=add(parent,'div',undefined,'google-pc-frame');frame.style.setProperty('--shot-width',asset.width+'px');frame.style.setProperty('--shot-ratio',String(asset.width/asset.height));
 const canvas=add(frame,'canvas');canvas.width=asset.width;canvas.height=asset.height;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',shot.title+'. '+shot.note);
 const ring=add(frame,'span',undefined,'google-pc-click');ring.style.left=(shot.x/asset.width*100)+'%';ring.style.top=(shot.y/asset.height*100)+'%';ring.setAttribute('aria-hidden','true');
 const cursor=add(frame,'span',undefined,'google-pc-cursor');cursor.style.left=ring.style.left;cursor.style.top=ring.style.top;cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<svg viewBox="0 0 32 40" fill="none"><path d="M2 2L27 23L16 24L11 35L2 2Z" fill="white" stroke="#102e28" stroke-width="2.5" stroke-linejoin="round"/></svg>';
 try{if(!googleBitmapCache.has(shot.image))googleBitmapCache.set(shot.image,createImageBitmap(new Blob([Uint8Array.from(atob(asset.bytes),c=>c.charCodeAt(0))],{type:asset.mime||'image/png'})));const bitmap=await googleBitmapCache.get(shot.image);canvas.getContext('2d').drawImage(bitmap,0,0);}catch{googleBitmapCache.delete(shot.image);add(parent,'p','Screenshot could not load. Close this guide and try again.','youtube-shot-load-error');}
 return frame;
}
function openGoogleScreenshot(kind,index){
 const shot=googlePCSteps[kind][index],dialog=plannerDialog('Google desktop guide',shot.title);dialog.classList.add('youtube-screenshot-dialog');
 const content=add(dialog,'div');const stage=add(content,'div',undefined,'youtube-screenshot-stage');void googleScreenshotCanvas(stage,shot);add(content,'p',shot.note,'youtube-screenshot-note');const zoom=button(content,'Zoom in',()=>{const expanded=stage.classList.toggle('is-zoomed');zoom.textContent=expanded?'Fit to screen':'Zoom in';zoom.setAttribute('aria-pressed',String(expanded));if(expanded)stage.scrollTo({left:Math.max(0,shot.x-stage.clientWidth/2),top:Math.max(0,shot.y-stage.clientHeight/2)});});zoom.setAttribute('aria-pressed','false');button(dialog,'Back to guide',()=>dialog.close()).className='youtube-setup-primary';dialog.showModal();return dialog;
}
function youtubeAppConnection(){const d=plannerDialog('Video library','YouTube on your phone');add(d,'p','Search your included library here, or open YouTube to find another video. You can paste its link into LifePilot. No API key is needed.');d.showModal();}
let youtubeMetadataCheck=0,youtubeMetadataRunning=false;
async function refreshYouTubeVideoMetadata(){}
function planMeals(){
 const date=plannerDate;
 const dialog=plannerDialog('Plan meals','What’s on your table?');const choices=add(dialog,'div',undefined,'meal-type-choices');for(const [slot,title,part] of [['breakfast','Breakfast','morning'],['lunch','Lunch','afternoon'],['dinner','Dinner','evening'],['snack','Snack / my own','afternoon']]){const b=button(choices,'',()=>{dialog.close();editTask({...newPlannedTask(part,'meal',title),date,meal:{slot,time:'',prep:'',notes:'',items:[]}});});add(b,'span','◌');add(b,'strong',title);add(b,'small',DAY_PARTS.find(p=>p.id===part).name);}
 button(dialog,'Use a saved meal',()=>{dialog.close();savedTaskLibrary({kind:'meal',date});}).className='studio-text-button';const recent=taskClient.state.tasks.filter(t=>t.kind==='meal'&&!t.template&&!t.archived).slice(-4).reverse();if(recent.length){const section=add(dialog,'section',undefined,'recent-meals');add(section,'h3','Make it again');for(const t of recent){const b=button(section,t.title,()=>{dialog.close();editTask(instantiateTask(t,date,taskPart(t)));});add(b,'small',mealSummary(t).items+' foods · fresh log');}}dialog.showModal();
}
function renderEssentials(parent,tasks){
 const section=add(parent,'section',undefined,'life-essentials');section.setAttribute('aria-label','Daily essentials');const head=add(section,'header');add(head,'h2','Essentials');add(head,'span','For this date only');
 const water=tasks.find(t=>t.kind==='water');const w=add(section,'article',undefined,'essential-water');const heading=add(w,'div',undefined,'essential-heading');add(heading,'span','◒','essential-icon');add(heading,'h3','Water');
 const bottle=add(w,'div',undefined,'water-vessel');bottle.style.setProperty('--water-level',(water?Math.min(100,water.count/water.target*100):0)+'%');bottle.setAttribute('aria-hidden','true');add(bottle,'i');
 if(water){const tally=add(w,'div',undefined,'water-tally');add(tally,'strong',String(water.count));add(tally,'span','/ '+water.target+' glasses');const controls=add(w,'div',undefined,'water-controls');const minus=button(controls,'−',()=>saveTask({...water,count:water.count-1,done:water.count-1>=water.target}));minus.disabled=water.count===0;minus.setAttribute('aria-label','Remove one glass');const plus=button(controls,'＋ Glass',()=>saveTask({...water,count:water.count+1,done:water.count+1>=water.target}));plus.disabled=water.count>=100;button(w,'Edit goal',()=>editTask(water)).className='essential-link';}
 else {button(w,'Set up water',()=>editTask(newPlannedTask('morning','water','Drink water'))).className='essential-action';}
 const training=tasks.filter(t=>t.kind==='training'),tr=add(section,'article',undefined,'essential-training');const th=add(tr,'div',undefined,'essential-heading');add(th,'span','↟','essential-icon');add(th,'h3','Training');
 if(training.length){for(const t of training){const row=add(tr,'div',undefined,'essential-check');button(row,taskComplete(t)?'✓':'○',()=>togglePlannedTask(t)).setAttribute('aria-label',(taskComplete(t)?'Reopen ':'Complete ')+t.title);button(row,t.title,()=>editTask(t));const detail=trainingSummary(t);add(tr,'small',detail.sets?detail.done+' / '+detail.sets+' sets logged · '+detail.exercises+(detail.exercises===1?' exercise':' exercises'):'Add exercises and track your session','essential-detail');}button(tr,'＋ Session',()=>editTask(newPlannedTask('afternoon','training','Training'))).className='essential-link';}
 else {button(tr,'Schedule training',()=>editTask(newPlannedTask('afternoon','training','Training'))).className='essential-action';}
 const meals=tasks.filter(t=>t.kind==='meal'),m=add(section,'article',undefined,'essential-meals');const mh=add(m,'div',undefined,'essential-heading');add(mh,'span','◌','essential-icon');add(mh,'h3','Meals');
 if(meals.length){for(const t of meals){const row=add(m,'div',undefined,'essential-meal-row');const check=button(row,taskComplete(t)?'✓':'○',()=>togglePlannedTask(t));check.setAttribute('aria-label',(taskComplete(t)?'Reopen ':'Complete ')+t.title);const copy=button(row,'',()=>editTask(t));add(copy,'strong',t.title);const detail=mealSummary(t);add(copy,'small',(t.meal?.time?t.meal.time+' · ':'')+detail.items+' foods'+(detail.items?' · '+detail.eaten+' logged':''));}}
 button(m,meals.length?'Plan another meal':'Plan meals',planMeals).className=meals.length?'essential-link':'essential-action';
}
function renderPlannerTask(list,t){
 const complete=taskComplete(t),row=add(list,'article',undefined,'agenda-task');row.dataset.taskId=t.id;row.classList.toggle('task-done',complete);
 const check=button(row,complete?'✓':'',()=>togglePlannedTask(t));check.className='task-check';check.setAttribute('aria-label',(complete?'Reopen ':'Complete ')+t.title);check.setAttribute('aria-pressed',String(complete));
 const copy=add(row,'div',undefined,'task-copy');button(copy,t.title,()=>t.video?openVideo({...t.video,group:t.group}):editTask(t)).className='task-title';
 const percent=t.video?(plannerDate===localDay()?remainingVideo(t.video,read('progress'),{}).percent:t.savedPercent||0):0;
 const meta=add(copy,'div',undefined,'day-task-meta');add(meta,'span',t.kind==='water'?t.count+' / '+t.target+' glasses':complete?'Finished':t.video?(complete?100:percent)+'% watched':t.minutes+' min');if(t.video)add(meta,'span',sections[t.group]?.[0]||'Video','task-source');else if(t.kind&&t.kind!=='task')add(meta,'span',t.kind==='meal'?'Meal':t.kind==='training'?'Training':'Water','task-source');
 if(t.video&&!complete){const state=plannerDate===localDay()?remainingVideo(t.video,read('progress'),{}):null;const duration=Number(t.video.duration)||t.minutes*60;const seconds=state?.known?state.seconds:duration*(1-percent/100);add(meta,'span',(state?.known||t.video.duration?'':'~')+Math.ceil(seconds/60)+' min left');}
 if(t.kind==='training'){const d=trainingSummary(t);if(d.sets)add(meta,'span',d.done+'/'+d.sets+' sets logged');}if(t.kind==='meal'){const d=mealSummary(t);if(d.items)add(meta,'span',d.eaten+'/'+d.items+' foods logged');}
 const due=deadlineState(t);if(due){const badge=add(meta,'span',due.label,'deadline-badge');badge.dataset.tone=complete?'complete':due.tone;}
 if(t.video&&!complete){const bar=add(copy,'progress');bar.value=percent;bar.max=100;bar.setAttribute('aria-label','Video completion for '+t.title);}
 const menu=add(add(row,'div',undefined,'task-options'),'details');add(menu,'summary','•••').setAttribute('aria-label','Options for '+t.title);const pop=add(menu,'div');button(pop,'Edit / deadline',()=>editTask(t));for(const p of DAY_PARTS)if(p.id!==taskPart(t))button(pop,'Move to '+p.name.toLowerCase(),()=>{plannerPage=1;saveTask({...t,part:p.id});});button(pop,'Reschedule',()=>editTask(t));button(pop,'Save as reusable',()=>{const copy=reusableTask(t);editTask(copy);});button(pop,'Remove from plan',()=>saveTask({...t,archived:true}));
}
function plannerHistory(){
 const dialog=plannerDialog('Progress history','A little further, every day.');add(dialog,'p','Choose a date to see its plan. Empty days stay empty.','quiet');const header=add(dialog,'div',undefined,'history-controls');button(header,'‹ Previous week',()=>{historyEnd=shiftDay(historyEnd,-7);draw();});const label=add(header,'strong');const next=button(header,'Next week ›',()=>{historyEnd=shiftDay(historyEnd,7);draw();});const content=add(dialog,'div',undefined,'history-content');
 const draw=()=>{label.textContent=plannerDateLabel(shiftDay(historyEnd,-6),{month:'short',day:'numeric'})+' – '+plannerDateLabel(historyEnd,{month:'short',day:'numeric'});next.disabled=historyEnd>=localDay();content.replaceChildren();const all=taskClient.state.tasks;const days=Array.from({length:7},(_,i)=>shiftDay(historyEnd,i-6));const reviews=days.map(d=>dayReview(all,d));
 const stats=add(content,'div',undefined,'history-totals');for(const [number,text] of [[reviews.reduce((n,r)=>n+r.done,0),'tasks finished'],[reviews.reduce((n,r)=>n+r.training,0),'training sessions'],[reviews.reduce((n,r)=>n+r.meals,0),'meals logged'],[reviews.reduce((n,r)=>n+r.water,0),'glasses logged']]){const s=add(stats,'div');add(s,'strong',String(number));add(s,'span',text);}
 const chart=add(content,'div',undefined,'history-chart');for(const [i,date] of days.entries()){const r=reviews[i],col=button(chart,'',()=>{choosePlanDate(date);dialog.close();});col.setAttribute('aria-label',plannerDateLabel(date)+': '+r.done+' of '+r.count+' tasks finished');const track=add(col,'span',undefined,'history-bar');const fill=add(track,'i');fill.style.height=(r.percent||0)+'%';add(col,'strong',r.count?r.percent+'%':'—');add(col,'small',plannerDateLabel(date,{weekday:'short'}));}
 const breakdown=add(content,'details',undefined,'history-breakdown');add(breakdown,'summary','Daily breakdown');const list=add(breakdown,'div',undefined,'history-days');for(const [i,date] of days.entries()){const r=reviews[i],row=button(list,'',()=>{choosePlanDate(date);dialog.close();});add(row,'span',plannerDateLabel(date,{weekday:'short',month:'short',day:'numeric'}));add(row,'strong',r.count?r.done+' / '+r.count+' finished':'No tasks scheduled');if(r.departures.length)add(row,'small',r.departures.length+' rescheduled');}
 add(content,'p','Completion belongs to the planned date. Video history uses saved playback progress; no earlier activity is invented.','history-note');};draw();dialog.showModal();
}
function showDeadlineAlert(task,test=false){
 document.getElementById('deadline-task-alert')?.remove();const notice=add(document.body,'section',undefined,'deadline-task-alert');notice.id='deadline-task-alert';notice.setAttribute('role','alert');notice.setAttribute('aria-label',test?'Deadline reminder test':'Deadline reminder');add(notice,'span',test?'REMINDER PREVIEW':'A DATE YOU WANTED TO REMEMBER','eyebrow');add(notice,'h2',test?'A gentle nudge, at the right time.':task.title);add(notice,'p',test?'Your saved deadline reminders appear here while the app is open.':deadlineState(task)?.label||'Time for your reminder.','quiet');const actions=add(notice,'div');
 const dismiss=()=>{if(!test){const seen=read('deadline-reminder-seen');seen[reminderKey(task)]=Date.now();write('deadline-reminder-seen',seen);}notice.remove();if(!test)checkTaskReminders();};
 if(!test){button(actions,'Open task',()=>{dismiss();task.chineseDay?openChineseTask(task):task.reminderOnly?uxReminder(task):uxTaskEditor(taskClient.state.tasks.find(t=>t.id===task.id)||task);});button(actions,'Snooze 10 min',()=>{const snoozed=read('deadline-reminder-snoozed');snoozed[reminderKey(task)]=Date.now()+600000;write('deadline-reminder-snoozed',snoozed);notice.remove();});}button(actions,'Dismiss',dismiss);
}
function checkTaskReminders(){
 if(!taskClient||document.querySelector('dialog[open]'))return;const existing=document.getElementById('deadline-task-alert');if(existing&&!existing.dataset.test){const current=taskClient.state.tasks.find(t=>t.id===existing.dataset.taskId);if(current&&(taskComplete(current)||current.archived||(!current.repeatDays?.length&&current.remindAt!==existing.dataset.remindAt&&(!current.notifyAtStart||current.date+'T'+current.startTime!==existing.dataset.remindAt))))existing.remove();}
 if(document.getElementById('deadline-task-alert'))return;
 const seen=read('deadline-reminder-seen'),snoozed=read('deadline-reminder-snoozed');const task=dueTaskReminders(taskClient.state.tasks).find(t=>!seen[reminderKey(t)]&&!(snoozed[reminderKey(t)]>Date.now()));if(task){showDeadlineAlert(task);const alert=document.getElementById('deadline-task-alert');alert.dataset.taskId=task.id;alert.dataset.remindAt=task.remindAt;}
}
function deadlineReminderSettings(){const d=plannerDialog('Reminders','A nudge while LifePilot is open');add(d,'p','Your reminders are saved on this phone. Keep LifePilot open to see them. Home-screen installation does not provide background alarms in this version.');button(d,'Preview reminder',()=>{d.close();showDeadlineAlert({},true);document.getElementById('deadline-task-alert').dataset.test='true';});d.showModal();}
function plannerDeadlines(){
 const dialog=plannerDialog('Deadlines','Keep the important dates close.');button(dialog,'＋ Add deadline',()=>{dialog.close();editTask({id:crypto.randomUUID(),title:'',date:plannerDate,minutes:0,milestone:true,done:false,archived:false,dueDate:plannerDate});});button(dialog,'Reminder settings',()=>{dialog.close();deadlineReminderSettings();}).className='studio-text-button';const all=taskClient.state.tasks,open=all.filter(t=>!t.template&&!t.archived&&!taskComplete(t)&&deadlineState(t)).sort((a,b)=>deadlineState(a).at-deadlineState(b).at);
 if(!open.length)add(dialog,'p','No deadlines yet. Add a date without scheduling a task.','planner-dialog-empty');for(const t of open){const row=add(dialog,'article',undefined,'horizon-entry');row.dataset.tone=deadlineState(t).tone;add(row,'span',deadlineState(t).label,'horizon-date');button(row,t.title,()=>{dialog.close();editTask(t);}).className='horizon-title';button(row,'Complete',()=>{togglePlannedTask(t);dialog.close();plannerDeadlines();});}
 const done=all.filter(t=>!t.template&&t.dueDate&&!t.archived&&taskComplete(t));if(done.length){const more=add(dialog,'details',undefined,'horizon-more');add(more,'summary','Completed · '+done.length);for(const t of done){const row=add(more,'div',undefined,'horizon-done-row');add(row,'span',t.title);button(row,'Reopen',()=>{togglePlannedTask(t);dialog.close();plannerDeadlines();});}}
 const removed=all.filter(t=>!t.template&&t.dueDate&&t.archived);if(removed.length){const more=add(dialog,'details',undefined,'horizon-more');add(more,'summary','Removed deadlines · '+removed.length);for(const t of removed){const row=add(more,'div',undefined,'horizon-done-row');add(row,'span',t.title);button(row,'Restore',()=>{saveTask({...t,archived:false});dialog.close();plannerDeadlines();});}}
 dialog.showModal();
}
function legacyToday(){
 view.classList.add('life-day');const all=taskClient.state.tasks,review=dayReview(all,plannerDate),active=review.tasks,budget=taskClient.state.settings?.budget||120;
 const head=add(view,'header',undefined,'life-day-head');const title=add(head,'div');add(title,'span','YOUR SPACE. YOUR PACE.','life-kicker');add(title,'h1',plannerDate===localDay()?'Today, on purpose.':'A day of your own.');
 const actions=add(head,'div',undefined,'life-head-actions');button(actions,'History',()=>{historyEnd=plannerDate>localDay()?localDay():plannerDate;plannerHistory();});button(actions,'＋ Add task',()=>chooseTaskType()).className='life-primary';
 const toolbar=add(view,'div',undefined,'life-toolbar');const controls=add(toolbar,'div',undefined,'life-date');button(controls,'‹',()=>choosePlanDate(shiftDay(plannerDate,-1))).setAttribute('aria-label','Previous day');const d=add(controls,'input');d.type='date';d.value=plannerDate;d.setAttribute('aria-label','Plan date');d.onchange=()=>{if(d.value)choosePlanDate(d.value);};button(controls,'›',()=>choosePlanDate(nextDay(plannerDate))).setAttribute('aria-label','Next day');if(plannerDate!==localDay())button(controls,'Today',()=>choosePlanDate(localDay()));
 const tools=add(toolbar,'div',undefined,'life-tools');button(tools,'Saved tasks',()=>savedTaskLibrary());const due=all.filter(t=>!t.template&&!t.archived&&!taskComplete(t)&&deadlineState(t));const critical=due.filter(t=>deadlineState(t).tone!=='upcoming').length;button(tools,'Deadlines'+(due.length?' · '+due.length:''),plannerDeadlines).className=critical?'has-due':'';
 const week=add(view,'nav',undefined,'life-week');week.setAttribute('aria-label','Seven day overview');for(let i=-3;i<=3;i++){const date=shiftDay(plannerDate,i),r=dayReview(all,date);const b=button(week,'',()=>choosePlanDate(date));b.setAttribute('aria-label',plannerDateLabel(date)+', '+r.done+' of '+r.count+' complete');b.setAttribute('aria-current',String(date===plannerDate));const weekday=add(b,'span',plannerDateLabel(date,{weekday:'short'}));const ring=add(b,'strong',String(Number(date.slice(-2))),'week-ring');ring.style.setProperty('--ring-fill',(r.percent||0)+'%');add(b,'small',r.count?r.done+'/'+r.count:'Open');}
 const modes=add(view,'div',undefined,'life-mobile-modes');modes.setAttribute('aria-label','Planner view');for(const [id,title] of [['plan','Day plan'],['essentials','Essentials']]){const b=button(modes,title,()=>{plannerMobileView=id;render();});b.setAttribute('aria-pressed',String(plannerMobileView===id));}
 const layout=add(view,'div',undefined,'life-workspace');layout.dataset.mobileView=plannerMobileView;const main=add(layout,'section',undefined,'life-focus');main.setAttribute('aria-label','Day plan');
 const tabs=add(main,'div',undefined,'life-periods');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Day sections');
 for(const p of DAY_PARTS){const tasks=active.filter(t=>taskPart(t)===p.id&&t.kind!=='water'),finished=tasks.filter(taskComplete).length;const b=button(tabs,'',()=>{plannerPart=p.id;plannerPage=1;render();view.querySelector('#period-tab-'+p.id)?.focus({preventScroll:true});});b.id='period-tab-'+p.id;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(plannerPart===p.id));b.setAttribute('aria-controls','period-panel');b.tabIndex=plannerPart===p.id?0:-1;b.style.setProperty('--part-color',p.color);const top=add(b,'span');add(top,'strong',p.name);add(top,'i',finished+'/'+tasks.length);add(b,'small',p.start+'–'+p.end);const progress=add(b,'progress');progress.value=finished;progress.max=Math.max(1,tasks.length);progress.setAttribute('aria-label',p.name+' completion');b.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const index=DAY_PARTS.findIndex(p=>p.id===plannerPart);plannerPart=DAY_PARTS[e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowRight'?1:2))%3].id;plannerPage=1;render();view.querySelector('#period-tab-'+plannerPart)?.focus({preventScroll:true});}};}
 const p=DAY_PARTS.find(p=>p.id===plannerPart),tasks=active.filter(t=>taskPart(t)===p.id&&t.kind!=='water');const panel=add(main,'section',undefined,'life-period-panel');panel.id='period-panel';panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','period-tab-'+p.id);panel.style.setProperty('--part-color',p.color);
 const ph=add(panel,'header',undefined,'life-period-head');const text=add(ph,'div');add(text,'span',plannerDate===localDay()&&currentPart()===p.id?'THIS MOMENT':'MAKE IT YOURS','life-kicker');add(text,'h2',p.name);add(text,'p',p.start+' — '+p.end);const orbit=add(ph,'div',undefined,'period-orbit');orbit.dataset.period=p.id;orbit.setAttribute('aria-hidden','true');add(orbit,'i');
 const quick=add(panel,'form',undefined,'life-quick');const input=add(quick,'input');input.placeholder='One thing for this '+p.name.toLowerCase()+'…';input.setAttribute('aria-label','New task');input.maxLength=240;input.required=true;const submit=add(quick,'button','＋');submit.type='submit';submit.setAttribute('aria-label','Add quick task');quick.onsubmit=e=>{e.preventDefault();if(!quick.reportValidity()||!input.value.trim())return;chooseTaskType(p.id,input.value.trim());};
 const done=tasks.filter(taskComplete),open=tasks.filter(t=>!taskComplete(t));const list=add(panel,'div',undefined,'life-task-list');const pageSize=innerWidth<781||innerHeight<820?2:3,pages=Math.max(1,Math.ceil(open.length/pageSize));plannerPage=Math.min(plannerPage,pages);
 for(const task of open.slice((plannerPage-1)*pageSize,plannerPage*pageSize))renderPlannerTask(list,task);
 if(!open.length){const empty=add(list,'div',undefined,'life-empty');add(empty,'span',done.length?'✦':'◌');add(empty,'h3',done.length?'A little room to breathe.':'Your '+p.name.toLowerCase()+', unwritten.');add(empty,'p',done.length?'Everything scheduled here is finished.':'Only what you schedule belongs here.');}
 if(pages>1){const pager=add(panel,'div',undefined,'life-pagination');const prev=button(pager,'‹ Previous',()=>{plannerPage--;render();});prev.disabled=plannerPage===1;add(pager,'span',plannerPage+' / '+pages+' · '+open.length+' tasks');const next=button(pager,'Next ›',()=>{plannerPage++;render();});next.disabled=plannerPage===pages;}
 if(done.length){const lower=add(panel,'section',undefined,'finished-under-card');const heading=add(lower,'header');add(heading,'span','✦');add(heading,'h3','Finished · '+done.length);const finishedList=add(lower,'div');const count=3,total=Math.ceil(done.length/count);plannerFinishedPage=Math.min(plannerFinishedPage,total);for(const t of done.slice((plannerFinishedPage-1)*count,plannerFinishedPage*count))renderPlannerTask(finishedList,t);if(total>1){const pager=add(lower,'div',undefined,'life-pagination');const back=button(pager,'Previous',()=>{plannerFinishedPage--;render();});back.disabled=plannerFinishedPage===1;add(pager,'span',plannerFinishedPage+' / '+total);const next=button(pager,'Next',()=>{plannerFinishedPage++;render();});next.disabled=plannerFinishedPage===total;}}
 const departures=review.departures.filter(t=>t.part===p.id);if(departures.length){const b=button(panel,'Rescheduled · '+departures.length,()=>{const dialog=plannerDialog('Rescheduled tasks','A change of plan.');for(const t of departures){const row=add(dialog,'div',undefined,'planner-archive-row');add(row,'strong',t.title);add(row,'span','Moved to '+plannerDateLabel(t.to));}dialog.showModal();});b.className='life-finished';}
 if(review.removed.length){button(panel,'Removed · '+review.removed.length,()=>{const dialog=plannerDialog('Removed tasks','Still here if you need them.');for(const t of review.removed){const row=add(dialog,'div',undefined,'planner-archive-row');add(row,'span',t.title);button(row,'Restore',()=>{saveTask({...t,archived:false});dialog.close();});}dialog.showModal();}).className='life-finished';}
 const side=add(layout,'div',undefined,'life-companion');const progress=add(side,'section',undefined,'life-progress');progress.setAttribute('aria-label','Day progress');const ring=add(progress,'div',undefined,'day-progress-ring');ring.style.setProperty('--ring-fill',(review.percent||0)+'%');add(ring,'strong',review.percent===null?'—':review.percent+'%');const progressCopy=add(progress,'div');add(progressCopy,'h2','Small steps. Real progress.');add(progressCopy,'p',review.count?review.done+' of '+review.count+' scheduled tasks finished':'Nothing scheduled for this date');
 renderEssentials(side,active);
 const foot=add(view,'footer',undefined,'life-day-foot');add(foot,'span','China time · No automatic carry-over');const sync=add(foot,'span',taskClient.status,'planner-sync');sync.setAttribute('role','status');if(taskClient.conflict)button(foot,'Review competing edits',reviewTaskConflict);
 const settings=add(foot,'details',undefined,'life-plan-settings');add(settings,'summary','Plan settings');const form=add(settings,'form',undefined,'today-budget');const label=add(form,'label','Focus budget · minutes');const time=add(label,'input');time.type='number';time.min=15;time.max=720;time.value=budget;time.required=true;const save=add(form,'button','Save');save.type='submit';form.onsubmit=async e=>{e.preventDefault();if(form.reportValidity())await taskClient.budget(Number(time.value));};button(settings,'Deadline reminders',deadlineReminderSettings);button(settings,'Storage & installation',phonePlan);
}

function reviewTaskConflict(){
 const dialog=add(document.body,'dialog',undefined,'task-editor');dialog.setAttribute('aria-label','Review task sync conflict');const head=add(dialog,'header');add(head,'h2','Two versions of your plan');button(head,'✕',()=>dialog.close()).setAttribute('aria-label','Close sync review');add(dialog,'p','Another device edited a task while your change was waiting. Your version is still kept on this device. Choose which version to keep.','quiet');
 const changes=add(dialog,'div',undefined,'sync-comparison');const status=add(dialog,'p','','quiet');
 void fetch('/api/tasks',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(remote=>{for(const local of taskClient.state.tasks){const pc=remote.tasks.find(t=>t.id===local.id);if(pc&&(pc.title!==local.title||pc.done!==local.done||pc.date!==local.date||pc.archived!==local.archived||taskPart(pc)!==taskPart(local)||pc.dueDate!==local.dueDate||pc.dueTime!==local.dueTime||pc.minutes!==local.minutes||pc.milestone!==local.milestone)){add(changes,'p','This device: '+local.title+' · '+local.date+' · '+(local.done?'finished':'open')+' · '+taskPart(local)+' · '+(local.dueDate?'Due '+local.dueDate+' '+(local.dueTime||''):'No deadline'));add(changes,'p','PC: '+pc.title+' · '+pc.date+' · '+(pc.done?'finished':'open')+' · '+taskPart(pc)+' · '+(pc.dueDate?'Due '+pc.dueDate+' '+(pc.dueTime||''):'No deadline'),'quiet')}}}).catch(()=>{status.textContent='The PC is unavailable. Both versions are retained.'});
 for(const [label,choice] of [['Keep the stored version','pc'],['Keep this device’s edits','mine']])button(dialog,label,async()=>{try{await taskClient.resolve(choice);dialog.close()}catch(error){status.textContent=error.message}});
 dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
}
function phonePlan(){window.lifePilot.openStorage();}
function playlistGallery() {
  const header = add(view, 'header', undefined, 'playlist-header');
  add(header,'p','YOUR LIBRARY','eyebrow');
  add(header,'h1','Your playlists.');
  add(header,'p','Follow what matters. Learn at your pace.','library-subtitle');
  const toolbar=add(view,'section',undefined,'library-toolbar');const filters=add(toolbar,'div');let libraryType='all';
  const search=add(toolbar,'input');search.type='search';search.placeholder='Find a playlist';search.setAttribute('aria-label','Find a playlist');
  const filterStatus=add(view,'p','','library-empty');filterStatus.setAttribute('role','status');filterStatus.hidden=true;const applyFilter=()=>{const q=search.value.trim().toLowerCase();let count=0;for(const card of view.querySelectorAll('.playlist-card')){const kind=(['discover','ai','agents','stack','papers'].includes(card.dataset.category)?'news':'course');card.hidden=!!q&&!card.textContent.toLowerCase().includes(q)||libraryType!=='all'&&libraryType!==kind;if(!card.hidden)count++;}filterStatus.hidden=count>0;filterStatus.textContent=count?'':'No playlists match. Try another name or choose All playlists.';};
  for(const [id,label] of [['all','All playlists'],['news','News'],['course','Courses']]){const b=button(filters,label,()=>{libraryType=id;for(const x of filters.children)x.setAttribute('aria-pressed',String(x===b));applyFilter();});b.setAttribute('aria-pressed',String(id==='all'));}search.oninput=applyFilter;
  const gallery = add(view, 'div', undefined, 'playlist-gallery');
  for (const category of categories) {
    const [name, glyph] = sections[category];
    const local = model.local.filter(video => video.group === category);
    const videos = category === 'linux' ? [] : editionVideos(category);
    const queued = new Set(videos.map(video => video.id));
    const count = videos.length + local.filter(video => !queued.has(video.id)).length;
    const card = link(gallery, category, undefined, 'playlist-card');
    card.dataset.category = category;
    const cover = add(card, 'div', undefined, 'playlist-cover');
    cover.setAttribute('aria-hidden', 'true');
    const preview = videos.find(video => !video.url);
    if (preview) {
      const img = add(cover, 'img');
      img.alt = '';
      img.loading = 'lazy';
      img.src = 'https://i.ytimg.com/vi/' + preview.id + '/hqdefault.jpg';
      img.onerror = () => img.remove();
    }
    add(cover, 'span', glyph, 'playlist-glyph');
    const copy = add(card, 'div', undefined, 'playlist-copy');
    const title = add(copy, 'div', undefined, 'playlist-title');
    add(title, 'h2', name);
    add(title, 'span', '↗').setAttribute('aria-hidden', 'true');
    const videoCount = count + (count === 1 ? ' video' : ' videos');
    add(copy, 'p', category === 'chinese' && model.chineseWeek ? 'A full month · new videos each day' : category === 'linux' ? '1 lesson' + (count ? ' · ' + videoCount : '') : videoCount, 'playlist-count');
    add(copy, 'p', descriptions[category], 'quiet');
  }
}
const syllableCanvas=document.createElement('canvas');
function localizeChinese(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){if(node.parentElement.closest('.hanzi-phrase,.hanzi-pinyin,.chinese-month-grid,.chinese-month-toolbar,.chinese-routine-form,script,style,textarea,input'))continue;const text=node.textContent.trim();let pair=chineseLabels[text]||chineseLabelIndex.get(text.toLowerCase());
 let match;
 if(!pair&&(match=text.match(/^Day (\d+)$/)))pair=[`第${match[1]}天`,`Dì ${match[1]} tiān`];
 if(!pair&&(match=text.match(/^DAY (\d+)\s*\/\s*7$/i)))pair=[`第${match[1]}天 / 七天`,`Dì ${match[1]} tiān / qī tiān`];
 if(!pair&&(match=text.match(/^(\d+) of (\d+) listened$/)))pair=[`已听 ${match[1]} / ${match[2]}`,`Yǐ tīng ${match[1]} / ${match[2]}`];
 if(!pair&&(match=text.match(/^(.*) left$/)))pair=[`还剩 ${match[1]}`,`Hái shèng ${match[1]}`];
 if(!pair)continue;
 const span=document.createElement('span');span.className='hanzi-phrase';span.lang='zh-CN';span.setAttribute('aria-label',pair[0]+' — '+pair[1]);
 const syllables=chineseSyllables[pair[0]];let at=0;
 // Transliteration entries retain non-Han runs as one item; consume those runs together.
 const chunks=pair[0].match(/[\p{Script=Han}]|[^\p{Script=Han}]+/gu)||[];
 for(const chunk of chunks){const pronunciation=syllables?.[at++]||chineseCharSyllables[chunk]||chunk;
 if(!/\p{Script=Han}/u.test(chunk)){span.append(document.createTextNode(chunk));continue;}
 const cell=document.createElement('span');cell.className='hanzi-character';cell.setAttribute('aria-label',chunk+' — '+pronunciation);
 const han=document.createElement('span');han.className='character-face';han.textContent=chunk;const pin=document.createElement('span');pin.className='syllable-face';pin.textContent=pronunciation;pin.lang='zh-Latn-pinyin';cell.dataset.syllable=pronunciation;cell.append(han,pin);span.append(cell);
 }
 if(!node.parentElement.closest('button,a'))span.tabIndex=0;
 if(node.parentElement.hasAttribute('title'))node.parentElement.removeAttribute('title');node.replaceWith(span);
 }
 const fontSizes=new Map();
 for(const cell of root.querySelectorAll('.hanzi-character:not([data-sized])')){
 const phrase=cell.parentElement;let fontSize=fontSizes.get(phrase);if(!fontSize){fontSize=parseFloat(getComputedStyle(phrase).fontSize)||16;fontSizes.set(phrase,fontSize)}
 cell.dataset.sized='true';
 const pinSize=cell.closest('.day-picker')?20:cell.closest('.poster')?(cell.closest('.chinese-next')?15:18):Math.max(10,Math.min(26,fontSize*.72));
 const context=syllableCanvas.getContext('2d');context.font=`500 ${pinSize}px system-ui`;
 const width=Math.ceil(Math.max(fontSize*1.08,context.measureText(cell.dataset.syllable).width+6));
 cell.style.setProperty('--character-width',width+'px');cell.style.setProperty('--pronunciation-size',pinSize+'px');
 }
}
let chineseResizeFrame=0;
window.addEventListener('resize',()=>{
 if(currentRoute()!=='chinese'&&!player.classList.contains('chinese-player'))return;
 cancelAnimationFrame(chineseResizeFrame);chineseResizeFrame=requestAnimationFrame(()=>{for(const root of [currentRoute()==='chinese'?view:null,player.open&&player.classList.contains('chinese-player')?player:null].filter(Boolean)){for(const cell of root.querySelectorAll('.hanzi-character'))delete cell.dataset.sized;localizeChinese(root)}});
});

function render(){renderContent();renderPersonalVideoShelves();if(currentRoute()==='chinese')localizeChinese(view);}
let chineseLocalizationFrame=0;
new MutationObserver(records=>{
 if(currentRoute()!=='chinese'||!records.some(r=>!r.target.parentElement?.closest('.hanzi-phrase')))return;
 if(chineseLocalizationFrame)return;
 chineseLocalizationFrame=requestAnimationFrame(()=>{chineseLocalizationFrame=0;if(currentRoute()==='chinese')localizeChinese(view)});
}).observe(view,{childList:true,subtree:true,characterData:true});

let sidebarCompact=false,sidebarMobileOpen=false;
const sidebarPaths={competitions:'M8 3h8v6a4 4 0 0 1-8 0V3M8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 1v6m-4 2h8',stack:'M5 4h14v4H5zM5 10h14v4H5zM5 16h14v4H5z',home:'M3 10.5 12 3l9 7.5M5 9v12h5v-7h4v7h5V9',playlists:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',discover:'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3',ai:'M8 3v3m8-3v3M8 18v3m8-3v3M3 8h3m-3 8h3m12-8h3m-3 8h3M7 6h10l1 1v10l-1 1H7l-1-1V7zM10 10h4v4h-4z',agents:'M4 7h16M4 12h12M4 17h8m5-2 3 3-3 3m3-3h-5',systems:'m12 3 9 5-9 5-9-5 9-5M3 12l9 5 9-5M3 16l9 5 9-5',papers:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',chinese:'M3 5h12M9 3v2m-4 0c0 7 8 12 8 12m0-12c0 7-8 12-8 12m10 4 4-11 4 11m-6-4h5',linux:'m4 6 6 6-6 6m9 0h7',sprindi:'M5 19 19 5M5 5h14v14',library:'M3 5h18v12H3zM8 21h8m-4-4v4',saved:'M6 3h12v18l-6-4-6 4z',panel:'M3 4h18v16H3zM9 4v16',menu:'M4 6h16M4 12h16M4 18h16'};
function sidebarIcon(parent,id){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',sidebarPaths[id]||sidebarPaths.playlists);svg.append(path);parent.append(svg);return svg;}
function renderSidebar(route){
 const sidebar=document.querySelector('body>aside');sidebar.classList.add('app-sidebar');let head=sidebar.querySelector('.sidebar-head');if(!head){head=document.createElement('div');head.className='sidebar-head';sidebar.prepend(head);const brand=sidebar.querySelector('.brand');brand.setAttribute('aria-label','LifePilot home');brand.replaceChildren();const mark=add(brand,'span',undefined,'sidebar-mark');sidebarIcon(mark,'discover');const copy=add(brand,'span',undefined,'sidebar-brand-copy');add(copy,'strong','LifePilot');add(copy,'small','PERSONAL SPACE');head.append(brand);const toggle=button(head,'',()=>{if(matchMedia('(max-width:780px)').matches)sidebarMobileOpen=!sidebarMobileOpen;else sidebarCompact=!sidebarCompact;renderSidebar(currentRoute());});toggle.className='sidebar-toggle';toggle.setAttribute('aria-controls','main-navigation');}
 const connection=sidebar.querySelector('.local-status');if(connection&&!connection.dataset.observed){const update=()=>{const text=connection.textContent.toLowerCase();connection.dataset.connection=/unavailable|error|offline/.test(text)?'offline':/checking|connecting/.test(text)?'checking':'connected';};new MutationObserver(update).observe(connection,{childList:true,subtree:true,characterData:true});connection.dataset.observed='true';update();}
 const mobile=matchMedia('(max-width:780px)').matches,toggle=head.querySelector('.sidebar-toggle');document.body.classList.toggle('sidebar-compact',sidebarCompact);sidebar.classList.toggle('is-open',sidebarMobileOpen);toggle.setAttribute('aria-label',mobile?(sidebarMobileOpen?'Close navigation':'Open navigation'):(sidebarCompact?'Expand sidebar':'Collapse sidebar'));toggle.setAttribute('aria-expanded',String(mobile?sidebarMobileOpen:!sidebarCompact));toggle.replaceChildren();sidebarIcon(toggle,mobile?'menu':'panel');
 const nav=sidebar.querySelector('nav');nav.id='main-navigation';nav.replaceChildren();for(const [label,keys] of [['',['home','playlists','search']],['News',['ai','stack']],['Learn',['systems','chinese','competitions']],['Library',['saved']]]){const group=add(nav,'div',undefined,'sidebar-group');if(label)add(group,'p',label,'sidebar-group-label');for(const key of keys){const name=sections[key][0],item=link(group,key,undefined,'sidebar-link');item.setAttribute('aria-label',name);item.title=name;sidebarIcon(item,key);add(item,'span',name,'sidebar-link-label');if(key===route){item.setAttribute('aria-current','page');add(item,'i',undefined,'sidebar-current-dot').setAttribute('aria-hidden','true');}item.addEventListener('click',()=>{sidebarMobileOpen=false;sidebar.classList.remove('is-open');});}}
}
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&sidebarMobileOpen){sidebarMobileOpen=false;renderSidebar(currentRoute());document.querySelector('.sidebar-toggle')?.focus();}});
document.addEventListener('click',event=>{const sidebar=document.querySelector('.app-sidebar');if(sidebarMobileOpen&&sidebar&&!event.composedPath().includes(sidebar)){sidebarMobileOpen=false;renderSidebar(currentRoute());}});
window.addEventListener('resize',()=>{if(document.querySelector('.app-sidebar'))renderSidebar(currentRoute());});

function renderContent() {
  stopScene();
  stopScene = () => {};
  view.replaceChildren();
  view.classList.remove('three-part-day','life-day','ux-planner','competition-page','youtube-search-page','stack-news-page');
  const route = currentRoute();
  view.dataset.page = route;
  delete view.dataset.topic;
  delete view.dataset.listeningFocus;
  document.title = sections[route][0] + ' · LifePilot';
  renderSidebar(route);
  if(route==='search')return renderYouTubeSearch(view);
  if(route==='competitions')return renderCompetitions(view);
  if (!model) {
    pageHeader('LifePilot', failure || 'Loading your phone edition…');
    if (failure) button(view, 'Retry', load);
    return;
  }
  if(route==='chinese')chineseClampSelection();
  if(route==='chinese'&&chineseFocusMode){
    view.dataset.listeningFocus='true';
    const top=add(view,'header',undefined,'chinese-focus-bar');
    const back=button(top,'← 返回学习日',()=>{chineseFocusMode=false;render();window.scrollTo({top:0,behavior:'instant'});});back.setAttribute('aria-label','Return to listening days');
    const selected=model.chineseWeek?.days.find(day=>day.day===chineseDay);if(selected)add(top,'p',selected.title,'quiet');
    renderChineseDayBar(top);chineseListening(editionVideos('chinese'));return;
  }
  if (model.daily.warning) add(view, 'p', model.daily.warning, 'empty quiet');
  if (route === 'home') return today();
  if (route === 'playlists') return playlistGallery();
  if (route === 'library') {
    pageHeader('On this PC', 'Videos stored in your media folder. MP4, WebM and M4V are indexed on refresh.');
    button(view, 'Scan for videos', load);button(view,'Connect YouTube',()=>youtubeAppConnection()).className='local-connections';
    const empty = 'Add a video to media/ai or media/chinese, then scan again.';
    if (!model.local.length) return videoCards(view, [], empty);
    for (const key of categories) {
      const local = model.local.filter(video => video.group === key);
      if (!local.length) continue;
      heading(view, sections[key][0]);
      videoCards(view, local, empty);
    }
    return;
  }
  if (route === 'saved') {
    pageHeader('Saved', 'Your watchlist on this browser.');
    videoCards(view, savedVideos(), 'Save a video to watch it later.');
    return;
  }
  if (route === 'sprindi' && model.sprindi) {
    const topicIndex = location.hash.slice(1).split('/')[1];
    const selected = /^\d+$/.test(topicIndex ?? '')
      ? model.sprindi.groups[Number(topicIndex)]
      : undefined;
    if (selected) {
      view.dataset.topic = topicIndex;
      link(view, 'sprindi', '← Sprindi playlists', 'back-link');
      pageHeader(selected.title, selected.why);
      const stageNav = add(view, 'nav', undefined, 'sprindi-stage-nav');
      stageNav.setAttribute('aria-label', 'Sprindi sub-playlists');
      for (const [index, group] of model.sprindi.groups.entries()) {
        const stage = link(stageNav, 'sprindi/' + index, group.title);
        if (group === selected) stage.setAttribute('aria-current', 'page');
      }
      const ids = new Set(selected.videos.map(video => video.id));
      const videos = editionVideos('sprindi').filter(video => ids.has(video.id));
      const studio = add(view, 'section', undefined, 'topic-studio');
      studio.setAttribute('aria-label', selected.title + ' videos');
      videoCards(studio, videos, 'No videos in this playlist.', true);
      return;
    }
    pageHeader('Sprindi', 'Growth, brand, and AI. Pick what you want to explore.');
    const gallery = add(view, 'div', undefined, 'sprindi-collections');
    for (const [index, group] of model.sprindi.groups.entries()) {
      const collection = link(gallery, 'sprindi/' + index, undefined, 'sprindi-collection');
      collection.dataset.collection = String(index);
      const artwork = add(collection, 'div', undefined, 'collection-art');
      artwork.setAttribute('aria-hidden', 'true');
      const image = add(artwork, 'img');
      image.alt = '';
      image.loading = 'lazy';
      image.src = 'https://i.ytimg.com/vi/' + group.videos[0].id + '/hqdefault.jpg';
      image.onerror = () => image.remove();
      add(artwork, 'span', '▶', 'collection-play');
      const content = add(collection, 'div', undefined, 'collection-copy');
      add(content, 'p', group.videos.length + (group.videos.length === 1 ? ' video' : ' videos'), 'collection-count');
      add(content, 'h2', group.title);
      add(content, 'p', group.why, 'quiet');
      add(content, 'span', 'Explore ↗', 'collection-open');
    }
    return;
  }
  if(route==='papers'){researchDesk();return;}
  if(route==='systems'){conceptCollections();return;}
  if(route==='stack'){aiStudio('stack');return;}
  if(route==='agents'){
    pageHeader('Latest Technology','Recent agent technology · past 7 days.');
    const rss=model.agents;
    const room=add(view,'section',undefined,'learning-videos');
    videoCards(room,(rss?.videos||[]).slice(0,playlistPreferences(route).dailyLimit),'No matching uploads from the past seven days yet.',true);
    if(rss?.errors?.length){const errors=add(view,'details',undefined,'rss-channels');add(errors,'summary','Source connection status');for(const error of rss.errors)add(errors,'p',error.name+': '+error.error,'quiet');}
    return;
  }
  if(route==='ai'){aiStudio();return;}
  if (route === 'discover' || route === 'ai') {
    const discover = route === 'discover';
    const masthead = add(view, 'header', undefined, 'editorial-head');
    add(masthead, 'p', discover ? 'THE DAILY DETOUR' : 'SIGNAL / ARTIFICIAL INTELLIGENCE', 'eyebrow');
    add(masthead, 'h1', discover ? 'Stay curious.' : 'Latest in AI');
    const intro = add(masthead, 'div', undefined, 'editorial-intro');
    add(intro, 'p', discover ? 'One unexpected idea. A different way to see the world.' : 'New tools, agents and ideas worth trying.', 'quiet');
    add(intro, 'span', discover ? '01 / ONE DAILY PICK' : '01 / ONE AI UPDATE', 'edition-label');
    const videos = editionVideos(route).filter(video=>route!=='ai'||(model.aiRss?.sources||approvedAISources).some(source=>source.handle.toLowerCase()===(video.channel||'').toLowerCase()));
    const content = add(view, 'section', undefined, 'editorial-videos');
    content.setAttribute('aria-label', discover ? 'Discover selection' : 'AI selection');
    const label = add(content, 'div', undefined, 'editorial-section-label');
    add(label, 'span', discover ? 'THE UNEXPECTED' : 'IN FOCUS');
    const retained = route !== 'ai' && model.daily.curation?.[route]?.status === 'retained';
    add(label, 'span', retained ? 'PREVIOUS PICK · NO VERIFIED NEW SELECTION' : model.daily.starter ? 'STARTER SELECTION' : model.daily.date || 'CURATED SELECTION');
    if (route === 'ai' && model.aiRss) {
      const control = add(content, 'div', undefined, 'daily-limit');
      add(control, 'span', 'Make room for', 'quiet');
      const select = add(control, 'select');
      select.setAttribute('aria-label', 'AI videos today');
      for (let n=1;n<=5;n++) { const option=add(select,'option',`${n} video${n===1?'':'s'}`);option.value=n; }
      select.value=String(model.aiRss.todayLimit||1);
      const status=add(control,'span','today · resets to 1 tomorrow','quiet');
      select.onchange=async()=>{
        select.disabled=true;
        try {
          const response=await fetch('/api/ai-limit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({limit:Number(select.value)})});
          if(!response.ok)throw Error();
          await response.json();await load();
        }catch{status.textContent='Could not save. Try again.';select.disabled=false;}
      };
    }
    videoCards(content, videos, route === 'ai' ? 'No unseen uploads from the past seven days yet. Your channels are checked every 15 minutes.' : 'Your next selection will appear here.', true);
    if (route === 'ai' && model.aiRss) {
      const rss = model.aiRss;
      const sources=rss.sources||approvedAISources;
      const errors=(rss.errors||[]).filter(error=>sources.some(source=>source.name===error.name));
      add(content, 'p', rss.sources ? `${rss.successfulChannels}/${sources.length} channels connected · ${rss.queued} recent uploads · ${rss.checkedAt ? 'Last checked ' + new Date(rss.checkedAt).toLocaleString() : 'Connecting feeds…'}` : `${sources.length} selected channels · Restart the service to activate the updated collector.`, 'quiet rss-status');
      const list = add(content, 'details', undefined, 'rss-channels');
      add(list, 'summary', `Following ${sources.length} AI channels`);
      for (const source of sources) {const link=add(list,'a',source.name);link.href=`https://www.youtube.com/@${source.handle}/videos`;link.target='_blank';link.rel='noopener noreferrer';}
      if (errors.length) add(list, 'p', 'Feeds awaiting connection: ' + errors.map(e => e.name).join(', '), 'quiet');
    }
    const queued = new Set(videos.map(video => video.id));
    const local = model.local.filter(video => video.group === route && !queued.has(video.id));
    if (local.length) {
      heading(view, 'From your PC');
      videoCards(view, local, '', true);
    }
    return;
  }
  pageHeader(route === 'chinese' ? 'A little Chinese, every day.' : sections[route][0], route === 'chinese' ? '中文 · HSK 3 · Your evening listening room' : descriptions[route]);
  if (route === 'chinese' && model.chineseWeek) {
    renderChineseMonth(view);
    const levels = add(view, 'details', undefined, 'listening-levels');
    add(levels, 'summary', 'About the listening levels');
    add(levels, 'p', model.chineseWeek.levelNote, 'quiet');
  }
  const videos = route === 'linux' ? [] : editionVideos(route);
  if (route === 'linux') linux(model.daily.linux);
  else {
    if (route !== 'chinese') heading(view, 'Watch queue');
    if(route==='chinese')chineseListening(videos);else videoCards(view, videos, 'Nothing queued for this edition.', true);
  }
  const queued = new Set(videos.map(video => video.id));
  const matches = model.local.filter(video => video.group === route && !queued.has(video.id));
  if (matches.length) {
    heading(view, 'From your PC');
    videoCards(view, matches, '', true);
  }
}
async function load() {
  const latest = ++request;
  $('#connection').textContent = 'Loading your library…';
  try {
    const response = await fetch('/api/feed', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (latest !== request) return;
    failure=null;
    const signature = JSON.stringify(data);
    if (signature === feedSignature) { $('#connection').textContent = 'Private storage · this phone'; return; }
    feedSignature = signature;
    const sameChinese=model&&JSON.stringify(model.chineseWeek)===JSON.stringify(data.chineseWeek);
    model = { ...data, sprindi: data.sprindi ?? sprindiPlaylist };
    $('#connection').textContent = 'Private storage · this phone';
    if(!(currentRoute()==='papers'&&view.querySelector('.research-article'))&&!(currentRoute()==='chinese'&&sameChinese)&&!view.querySelector('form:focus-within,textarea:focus'))render();
  } catch {
    if (latest !== request) return;
    failure = 'Could not load the library. Reopen LifePilot when connected.';
    $('#connection').textContent = 'Library unavailable';
    if (!model) render();
  }
}
player.addEventListener('close', () => {
  stopTracking();
  stopTracking = () => {};
  clearInterval(progressTimer);
  if (youtubePlayer) {
    if (activeVideo && youtubePlayer.getDuration) recordProgress(activeVideo, youtubePlayer.getCurrentTime(), youtubePlayer.getDuration(), youtubePlayer.getPlayerState() === 0);
    youtubePlayer.destroy();
    youtubePlayer = null;
  }
  const native = $('#screen video');
  if (native && activeVideo && native.readyState > 0) {
    const positions = read('position');
    positions[activeVideo.id] = native.ended ? 0 : native.currentTime;
    write('position', positions);
  }
  $('#screen').replaceChildren();
  activeVideo = null;
  if (['saved','ai','stack','home'].includes(currentRoute())) render();
});
window.addEventListener('hashchange', () => {
  const update = () => { render(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); };
  if(chineseSwap){chineseSwap.skipTransition();chineseSwap=null;}
  update();
});
$('#notes-text').addEventListener('input', () => {
  if (!activeVideo) return;
  const notes = read('notes');
  notes[activeVideo.id] = $('#notes-text').value;
  try {
    localStorage.setItem('studio-notes', JSON.stringify(notes));
    $('#notes-status').textContent = 'Saved on this browser';
  } catch {
    $('#notes-status').textContent = 'Could not save. Copy your notes before closing.';
  }
});
taskClient=createTaskClient({read,write,onChange:()=>{const status=view.querySelector('.planner-sync');if(status)status.textContent=taskClient.status;if(['home','chinese'].includes(currentRoute())&&!view.querySelector('form:focus-within,.is-dragging')&&!player.open)render();}});
window.lifePilot.plannerSnapshot=()=>structuredClone(taskClient.state);window.lifePilot.sync=()=>taskClient.sync();
render();
load();
void taskClient.sync().then(()=>{checkTaskReminders();void refreshYouTubeVideoMetadata();});

setInterval(() => { if (!player.open && document.visibilityState === 'visible') load(); }, 300000);
window.addEventListener('focus', () => { if (!player.open){load();void taskClient.sync();} });
window.addEventListener('online',()=>void taskClient.sync());
setInterval(()=>void refreshYouTubeVideoMetadata(),1800000);
setInterval(checkTaskReminders,15000);window.addEventListener('focus',checkTaskReminders);
setInterval(()=>{if(!player.open&&!document.hidden)void taskClient.sync();if(followingToday&&localDay()!==plannerDate){plannerDate=localDay();if(currentRoute()==='home'&&!view.querySelector('form:focus-within,.is-dragging'))render();}},15000);

// Chinese study reminders are handled here, while the app is open.
function checkChineseReminder(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(now).map(part => [part.type, part.value]));
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const existing = $('#chinese-reminder');
  const prefs=playlistPreferences('chinese');
  const clock=value=>Number(value.slice(0,2))*60+Number(value.slice(3));
  if (chineseSession(undefined,today)?.done || !prefs.reminders || minutes < clock(prefs.start) || minutes >= clock(prefs.end)) { existing?.remove(); return; }
  if (player.open || existing || read('study-reminder').dismissed === today) return;
  const reminder = add(document.body, 'section', undefined, 'study-reminder');
  reminder.id = 'chinese-reminder';
  reminder.setAttribute('role', 'status');
  reminder.setAttribute('aria-label', 'Chinese study reminder');
  add(reminder, 'p', '文  YOUR EVENING LISTENING', 'eyebrow');
  add(reminder, 'h2', 'A little Chinese, right now.');
  add(reminder, 'p', prefs.start+'–'+prefs.end+' · China time', 'quiet');
  const controls = add(reminder, 'div', undefined, 'study-reminder-actions');
  const dismiss = () => { write('study-reminder', { dismissed: today }); reminder.remove(); };
  const start = link(controls, 'chinese', 'Open playlist ↗');
  start.addEventListener('click', ()=>{chineseMonth=today.slice(0,7);chineseDay=chineseDayLimit(courseTasks(taskClient.state),chineseMonth);chineseClampSelection();chineseFocusMode=false;dismiss();render();});
  button(controls, 'Dismiss', dismiss);
}
checkChineseReminder();
setInterval(checkChineseReminder, 30000);
window.addEventListener('focus', () => checkChineseReminder());
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkChineseReminder(); });
player.addEventListener('close', () => checkChineseReminder());

function checkOtherReminders(){
 const now=new Date();const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 const date=`${parts.year}-${parts.month}-${parts.day}`,clock=parts.hour+':'+parts.minute;
 for(const key of categories.filter(k=>k!=='chinese')){
  const prefs=playlistPreferences(key),id='reminder-'+key,existing=document.getElementById(id);
  if(!prefs.reminders||clock<prefs.start||clock>=prefs.end){existing?.remove();continue;}
  if(player.open||existing||read('reminder-dismissed')[key]===date)continue;
  const notice=add(document.body,'section',undefined,'study-reminder');notice.id=id;notice.setAttribute('role','status');notice.style.bottom=(24+categories.indexOf(key)*12)+'px';
  add(notice,'h2','Time for '+sections[key][0]);add(notice,'p',prefs.start+'–'+prefs.end+' · China time','quiet');
  const dismiss=()=>{const dismissed=read('reminder-dismissed');dismissed[key]=date;write('reminder-dismissed',dismissed);notice.remove()};
  const open=link(notice,key,'Open playlist ↗');open.onclick=dismiss;button(notice,'Dismiss',dismiss);
 }
}
setInterval(checkOtherReminders,30000);window.addEventListener('focus',checkOtherReminders);checkOtherReminders();

/* planner ux start */
// LifePilot planner workspace. Task data uses the existing revisioned PC store.
let uxMode='day',uxFilter='all',uxTaskSearch='',uxQuickDraft='',uxDragTask=null,uxReordering=false;
let uxDensity=read('todo-display').density==='compact'?'compact':'comfortable',uxCollapsedParts=new Set();
let uxCapture=read('capture-preferences');
let uxChinesePlanDay=Number(read('learning-picker').chineseDay)||chineseDay;
let uxTimer=read('focus-session'),uxAudio;
const uxDays=[['Mon',1],['Tue',2],['Wed',3],['Thu',4],['Fri',5],['Sat',6],['Sun',0]];
function uxItems(){return taskClient.state.tasks.filter(t=>!t.archived)}
function uxRefresh(){if(currentRoute()==='home')render();const panel=document.querySelector('#ux-focus-dialog .ux-focus');if(panel){panel.replaceChildren();uxFocusPanel(panel);}}
function uxEmpty(parent,title,copy){const el=add(parent,'div',undefined,'ux-empty');add(el,'span','◌');add(el,'h3',title);add(el,'p',copy);return el;}
function uxPrimary(parent,text,action){const b=button(parent,text,action);b.className='ux-primary';return b;}
function uxArchive(t){saveTask({...t,archived:true});youtubeToast('Moved to removed items.',{label:'Undo',run:()=>saveTask({...t,archived:false})});}
function uxClock(value){return value?value.slice(11,16):'';}
function uxDateTime(date=new Date()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date).replace(' ','T');}
function today(){
 view.classList.add('ux-planner');view.dataset.density=uxDensity;
 const all=uxItems(),dayTasks=scheduledTasks(all,plannerDate),done=dayTasks.filter(taskComplete).length;
 const names={day:'My day',ideas:'Ideas',routines:'Routines',reminders:'Reminders'};
 const header=add(view,'header',undefined,'ux-header'),copy=add(header,'div');add(copy,'p','LIFEPILOT / YOUR DAY','ux-workspace-kicker');add(copy,'h1',names[uxMode]);
 const tools=add(header,'div',undefined,'ux-header-tools');button(tools,'Backup',()=>window.lifePilot.openStorage()).className='ux-widget-button';if(uxTimer?.steps?.length)button(tools,'Open focus',uxOpenFocus);
 uxPrimary(tools,'＋ Add',()=>{if(uxMode==='day')uxAddTaskPanel();else if(uxMode==='ideas')uxIdeaEditor();else if(uxMode==='routines')uxRoutineEditor();else uxReminder();}).setAttribute('aria-label','Add '+({day:'task',ideas:'idea',routines:'routine',reminders:'reminder'}[uxMode]));
 const more=add(tools,'details',undefined,'ux-workspace-menu');add(more,'summary','•••').setAttribute('aria-label','Workspace options');const menu=add(more,'div');button(menu,'History',()=>{more.open=false;historyEnd=plannerDate>localDay()?localDay():plannerDate;plannerHistory();});button(menu,'Settings',()=>{more.open=false;uxSettings();});button(menu,'Focus timer',()=>{more.open=false;uxOpenFocus();});
 const tabs=add(view,'nav',undefined,'ux-tabs');tabs.setAttribute('aria-label','Planner sections');
 for(const [id,name,count] of [['day','My day',dayTasks.length],['ideas','Ideas',all.filter(t=>t.idea).length],['routines','Routines',all.filter(t=>t.routineSteps).length],['reminders','Reminders',all.filter(t=>t.reminderOnly).length]]){const b=button(tabs,'',()=>{uxMode=id;uxRefresh();});add(b,'span',name);add(b,'small',String(count));b.setAttribute('aria-current',uxMode===id?'page':'false');}
 const layout=add(view,'div',undefined,'ux-layout'),main=add(layout,'section',undefined,'ux-main');main.dataset.workspace=uxMode;
 if(uxMode==='day')uxDay(main,dayTasks,done);else if(uxMode==='ideas')uxIdeas(main,all);else if(uxMode==='routines')uxRoutines(main,all);else uxReminders(main,all);
 const foot=add(view,'footer',undefined,'ux-footer');add(foot,'span','China time · Asia/Shanghai');const status=add(foot,'span',taskClient.status,'planner-sync');status.setAttribute('role','status');if(taskClient.conflict)button(foot,'Review competing edits',reviewTaskConflict);
}
function uxDay(parent,tasks,done){
 const bar=add(parent,'div',undefined,'ux-daybar'),dates=add(bar,'div',undefined,'ux-dates');
 button(dates,'‹',()=>choosePlanDate(shiftDay(plannerDate,-1))).setAttribute('aria-label','Previous day');
 const dateLabel=add(dates,'label',undefined,'ux-readable-date');add(dateLabel,'strong',(plannerDate===localDay()?'Today · ':'')+plannerDateLabel(plannerDate,{weekday:'short',month:'short',day:'numeric'}));
 const date=add(dateLabel,'input');date.type='date';date.value=plannerDate;date.setAttribute('aria-label','Plan date');date.onchange=()=>{if(date.value)choosePlanDate(date.value);};
 button(dates,'›',()=>choosePlanDate(nextDay(plannerDate))).setAttribute('aria-label','Next day');if(plannerDate!==localDay())button(dates,'Today',()=>choosePlanDate(localDay()));
 const count=add(bar,'span',done+' / '+tasks.length+' completed','ux-day-count');
 const progress=add(parent,'progress',undefined,'ux-day-progress');progress.max=Math.max(1,tasks.length);progress.value=done;progress.setAttribute('aria-label','Day completion');
 uxTimeConflicts=new Set();add(parent,'p',tasks.length>=4?(tasks.length>4?'This day has '+tasks.length+' tasks. Delete or move extras to get down to four.':'Four tasks planned. Delete or move one before adding another.'):(4-tasks.length)+' task slots available today.','ux-task-limit-note');
 const quick=add(parent,'form',undefined,'ux-inline-capture');quick.setAttribute('aria-label','Quick add task');const input=add(quick,'input');input.placeholder='What do you want to get done?';input.setAttribute('aria-label','Quick task title');input.maxLength=240;input.required=true;input.value=uxQuickDraft;input.oninput=()=>uxQuickDraft=input.value;
 const save=add(quick,'button','Add task','ux-primary');save.type='submit';save.disabled=tasks.length>=4;input.disabled=tasks.length>=4;
 const times=add(quick,'div',undefined,'ux-quick-times');const from=studioInput(times,'Task from','',{type:'time',required:true}),to=studioInput(times,'Task to','',{type:'time',required:true});from.disabled=to.disabled=tasks.length>=4;const validate=()=>to.setCustomValidity(from.value&&to.value&&timeRangeMinutes(from.value,to.value)===null?'Choose an end time after the start, up to 12 hours.':'');from.oninput=to.oninput=validate;quick.onsubmit=e=>{e.preventDefault();if(!input.value.trim())return;const title=input.value.trim();uxQuickDraft='';saveTask({...newPlannedTask(),date:plannerDate,title,sticker:'personal',startTime:from.value,endTime:to.value,minutes:timeRangeMinutes(from.value,to.value)});view.querySelector('.ux-inline-capture input')?.focus();};
 const actionbar=add(parent,'div',undefined,'ux-actionbar'),filters=add(actionbar,'div',undefined,'ux-filters');
 const listHost=add(parent,'div',undefined,'ux-task-list');
 for(const [id,name] of [['all','All tasks'],['personal','Personal'],['chinese','Chinese'],['systems','Engineering']]){const b=button(filters,name,()=>{uxFilter=id;uxRefresh();});b.setAttribute('aria-pressed',String(uxFilter===id));}
 const find=add(actionbar,'form',undefined,'ux-task-search');find.onsubmit=e=>e.preventDefault();const search=add(find,'input');search.type='search';search.placeholder='Find a task';search.setAttribute('aria-label','Find a task');search.value=uxTaskSearch;search.oninput=()=>{uxTaskSearch=search.value;draw();};
 const display=add(bar,'select',undefined,'ux-density-select');display.setAttribute('aria-label','Task spacing');for(const [id,title] of [['comfortable','Comfortable'],['compact','Compact']]){const o=add(display,'option',title);o.value=id;}display.value=uxDensity;display.onchange=()=>{uxDensity=display.value;view.dataset.density=uxDensity;write('todo-display',{density:uxDensity});};

 const draw=()=>{listHost.replaceChildren();const filtered=tasks.filter(t=>(uxFilter==='all'||uxFilter==='personal'&&!t.group||t.group===uxFilter)&&[t.title,t.notes||''].join(' ').toLowerCase().includes(uxTaskSearch.toLowerCase())),open=filtered.filter(t=>!taskComplete(t));
 if(uxTaskSearch||uxFilter!=='all'){const count=add(listHost,'div',undefined,'ux-result-count');add(count,'span',filtered.length+(filtered.length===1?' matching task':' matching tasks'));button(count,'Clear filters',()=>{uxFilter='all';uxTaskSearch='';uxRefresh();});}
 if(!open.length)uxEmpty(listHost,uxTaskSearch?'No matching tasks.':filtered.length?'All done. Take a breath.':'Make room for what matters.',uxTaskSearch?'Try another word or choose All tasks.':filtered.length?'Your completed tasks are saved below.':'Add a task above or choose a learning session with Add.');
 for(const part of DAY_PARTS){const items=orderedTasks(open.filter(t=>taskPart(t)===part.id));if(!items.length)continue;const section=add(listHost,'section',undefined,'ux-task-group');section.dataset.part=part.id;const head=add(section,'header');const key=plannerDate+':'+part.id,collapsed=uxCollapsedParts.has(key);const heading=add(head,'h2');const fold=button(heading,part.name,()=>{if(uxCollapsedParts.has(key))uxCollapsedParts.delete(key);else uxCollapsedParts.add(key);const hidden=uxCollapsedParts.has(key);list.hidden=hidden;fold.setAttribute('aria-expanded',String(!hidden));});fold.setAttribute('aria-expanded',String(!collapsed));fold.setAttribute('aria-controls','tasks-'+part.id);add(head,'span',items.length+(items.length===1?' task':' tasks'));const list=add(section,'div');list.id='tasks-'+part.id;list.hidden=collapsed;for(const t of items)uxTaskRow(list,t);}
 const finished=filtered.filter(taskComplete);if(finished.length){const details=add(listHost,'details',undefined,'ux-completed');add(details,'summary','Completed · '+finished.length);for(const t of finished)uxTaskRow(details,t);}
 const old=taskClient.state.tasks.filter(t=>t.archived&&!t.template&&t.date===plannerDate);if(old.length){const removed=add(listHost,'details',undefined,'ux-completed');add(removed,'summary','Removed · '+old.length);for(const t of old){const row=add(removed,'div',undefined,'ux-restore');add(row,'span',t.title);button(row,'Restore',()=>saveTask({...t,archived:false}));}}
 };draw();const hint=add(parent,'p','Drag the grip to reorder within a section. Use its arrow keys for the same control.','ux-order-hint');hint.id='ux-order-hint';
}
async function uxDeleteTask(task){
 try{const r=await fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'delete',id:task.id,revision:task.revision})});if(!r.ok)throw Error(await r.text());await taskClient.sync();uxRefresh();youtubeToast('Task deleted permanently.');}catch(e){youtubeToast(e.message||'Could not delete this task.');}
}
async function uxReorder(id,targetId){
 if(uxReordering||id===targetId)return;const input=taskReorder(taskClient.state.tasks,id,targetId);if(!input)return;
 uxReordering=true;try{const r=await fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});if(!r.ok)throw Error(await r.text());await taskClient.sync();uxRefresh();view.querySelector('[data-task-id="'+id+'"] .ux-drag-handle')?.focus({preventScroll:true});youtubeToast('Task order saved. Scheduled times stay the same.');}catch(e){youtubeToast(e.message);await taskClient.sync();}finally{uxReordering=false;}
}
async function uxOpenDesktopWidget(){try{const r=await fetch('/api/desktop-widget/open',{method:'POST'});if(!r.ok)throw Error(await r.text());youtubeToast('Desktop widget is open. Drag its My day header to move it.');}catch(e){youtubeToast(e.message||'Could not open the desktop widget.');}}
function uxToggleTask(task){
 if(task.chineseDay&&!task.done&&!chineseSessionUnlocked(task)){openChineseTask(task);return;}
 const ids=task.video?[task.video.id]:task.chineseVideoIds||[],before=read('watched'),flags=Object.fromEntries(ids.map(id=>[id,!!before[id]]));
 togglePlannedTask(task);
 youtubeToast(task.done?'Task reopened.':'Task completed.',{label:'Undo',run:()=>{const latest=taskClient.state.tasks.find(t=>t.id===task.id);if(!latest)return;const restored={...latest,done:task.done};for(const key of ['chineseWatched','count','savedPercent'])if(task[key]!==undefined)restored[key]=structuredClone(task[key]);saveTask(restored);const watched=read('watched');for(const id of ids){if(flags[id])watched[id]=true;else delete watched[id];}write('watched',watched);for(const id of ids)refreshProgress(id);}});
}
function uxTaskRow(parent,t){
 const row=add(parent,'article',undefined,'ux-task-row');row.dataset.taskId=t.id;uxPaintTask(row,t);row.classList.toggle('is-done',taskComplete(t));
 if(!t.done){const grip=button(row,'⠿',()=>{});grip.className='ux-drag-handle';grip.draggable=true;grip.setAttribute('aria-label','Reorder '+t.title);grip.setAttribute('aria-describedby','ux-order-hint');grip.title='Drag to reorder · arrow keys move up or down';grip.ondragstart=e=>{uxDragTask=t.id;e.dataTransfer.setData('text/plain',t.id);e.dataTransfer.effectAllowed='move';row.classList.add('is-dragging');};grip.ondragend=()=>{uxDragTask=null;row.classList.remove('is-dragging');document.querySelectorAll('.is-drop-target').forEach(el=>el.classList.remove('is-drop-target'));};grip.onkeydown=e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const group=orderedTasks(scheduledTasks(taskClient.state.tasks,t.date).filter(x=>!x.done&&taskPart(x)===taskPart(t))),target=group[group.findIndex(x=>x.id===t.id)+(e.key==='ArrowUp'?-1:1)];if(target)void uxReorder(t.id,target.id);};row.ondragover=e=>{if(uxDragTask&&taskReorder(taskClient.state.tasks,uxDragTask,t.id)){e.preventDefault();row.classList.add('is-drop-target');}};row.ondragleave=()=>row.classList.remove('is-drop-target');row.ondrop=e=>{e.preventDefault();row.classList.remove('is-drop-target');if(uxDragTask)void uxReorder(uxDragTask,t.id);};}
 const check=button(row,taskComplete(t)?'✓':'',()=>uxToggleTask(t));check.className='ux-check';check.setAttribute('aria-label',(taskComplete(t)?'Reopen ':'Complete ')+t.title);check.setAttribute('aria-pressed',String(taskComplete(t)));if(t.chineseDay&&!t.done&&!chineseSessionUnlocked(t)){check.disabled=true;check.title='Complete the previous Chinese day first.';}
 const copy=add(row,'div',undefined,'ux-task-copy');button(copy,t.title,()=>uxTaskEditor(t)).className='ux-task-title';const meta=add(copy,'div',undefined,'ux-task-meta');if(!t.startTime)button(meta,'Set time',()=>uxScheduleEditor(t)).className='ux-time-chip';if(t.group)add(meta,'span',t.group==='systems'?'Engineering':sections[t.group]?.[0]||t.group,'ux-area');if(t.remindAt)add(meta,'span','◷ '+uxClock(t.remindAt));if(t.startTime){const timing=button(meta,t.startTime+'–'+uxEndTime(t),()=>uxScheduleEditor(t));timing.className='ux-time-chip';}const sticker=uxStickerInfo(t);const style=button(meta,sticker.icon+' '+(t.stickerLabel||sticker.name),()=>uxStickerPopup(style,t.sticker||'',id=>{uxStickerMotion={id:t.id,at:performance.now()};saveTask({...t,sticker:id});}));style.className='ux-sticker-chip';style.setAttribute('aria-label','Choose sticker for '+t.title);style.setAttribute('aria-haspopup','dialog');const due=deadlineState(t);if(due)add(meta,'span',due.label,'deadline-badge');if(t.chineseDay&&!chineseSessionUnlocked(t))add(copy,'p','Complete the previous listening day first.','ux-task-note');else if(t.notes){const notes=add(copy,'details',undefined,'ux-task-notes');add(notes,'summary','Notes');add(notes,'p',t.notes);}
 const actions=add(row,'div',undefined,'ux-row-actions');button(actions,'Delete',()=>uxDeleteTask(t)).className='ux-delete-button';if(t.chineseDay)button(actions,chineseSessionUnlocked(t)?'Listen':'Continue Chinese',()=>openChineseTask(t));if(t.video)button(actions,'Watch',()=>openVideo({...t.video,group:t.group}));if(!taskComplete(t))button(actions,'Focus',()=>uxStartTimer([{title:t.title,minutes:Math.max(1,t.minutes)}],t.id));const menu=add(actions,'details');menu.ontoggle=()=>{if(menu.open)for(const other of view.querySelectorAll('.ux-row-actions details[open]'))if(other!==menu)other.open=false;};menu.onclick=e=>{if(e.target.closest('button'))menu.open=false;};add(menu,'summary','•••').setAttribute('aria-label','Options for '+t.title);const list=add(menu,'div');button(list,'Edit task',()=>uxTaskEditor(t));button(list,'Move up',()=>{const group=orderedTasks(scheduledTasks(taskClient.state.tasks,t.date).filter(x=>!x.done&&taskPart(x)===taskPart(t))),prev=group[group.findIndex(x=>x.id===t.id)-1];if(prev)void uxReorder(t.id,prev.id);});button(list,'Move down',()=>{const group=orderedTasks(scheduledTasks(taskClient.state.tasks,t.date).filter(x=>!x.done&&taskPart(x)===taskPart(t))),next=group[group.findIndex(x=>x.id===t.id)+1];if(next)void uxReorder(t.id,next.id);});button(list,'Sticker & schedule',()=>uxScheduleEditor(t));button(list,'Set reminder',()=>uxTaskReminder(t));button(list,'Move to tomorrow',()=>saveTask({...t,date:nextDay(t.date)}));if(!t.chineseDay)button(list,'Save as reusable',()=>editTask(reusableTask(t)));button(list,'Delete permanently',()=>uxDeleteTask(t));
}
function uxTaskEditor(initial){
 if(initial.video||['training','meal','water'].includes(initial.kind))return editTask(initial);
 const t=structuredClone(initial),dialog=plannerDialog('Task details','Task details'),form=add(dialog,'form',undefined,'ux-form');
 dialog.classList.add('ux-side-panel');const title=studioInput(form,'Task',t.title,{required:true}),notes=studioInput(form,'Notes',t.notes||'',{area:true,max:6000});
 const pair=add(form,'div',undefined,'ux-form-grid');const date=studioInput(pair,'Plan date',t.date||plannerDate,{type:'date',required:true}),minutes=studioInput(pair,'Minutes',t.minutes||25,{type:'number',required:true});minutes.min=1;minutes.max=720;
 const group=add(pair,'select');group.setAttribute('aria-label','Task type');uxTaskTypeOptions(group,t.sticker||uxStickerForGroup(t.group)||'personal');
 const part=add(pair,'select');part.setAttribute('aria-label','Day section');for(const p of DAY_PARTS){const o=add(part,'option',p.name);o.value=p.id;}part.value=taskPart(t);
 const schedule=uxScheduleFields(form,t,minutes);group.onchange=()=>schedule.setSticker(group.value);
 const reminder=studioInput(form,'Reminder · optional',t.remindAt||'',{type:'datetime-local'});const options=add(form,'details');add(options,'summary','Deadline · optional');const dueDate=studioInput(options,'Due date',t.dueDate||'',{type:'date'}),dueTime=studioInput(options,'Due time',t.dueTime||'',{type:'time'});const error=add(form,'p','','ux-error');error.setAttribute('role','status');const submit=add(form,'button','Save task','ux-primary');submit.type='submit';
 form.onsubmit=e=>{e.preventDefault();if(!title.value.trim())return;if(reminder.value&&dueDate.value&&Date.parse(reminder.value+':00+08:00')>deadlineState({dueDate:dueDate.value,dueTime:dueTime.value}).at){error.textContent='Set the reminder at or before the deadline.';options.open=true;return;}uxStickerMotion={id:t.id,at:performance.now()};const saved=saveTask({...t,...schedule.read(),title:title.value.trim(),notes:notes.value,date:date.value,minutes:Number(minutes.value),group:t.video?t.group:uxGroupForType(group.value),part:part.value,remindAt:reminder.value,dueDate:dueDate.value,dueTime:dueDate.value?dueTime.value:''});if(saved)dialog.close();};dialog.showModal();title.focus();
}
function uxTaskReminder(t){const d=plannerDialog('Task reminder','When should we remind you?'),form=add(d,'form',undefined,'ux-form');add(form,'p',t.title);const time=studioInput(form,'Reminder · China time',t.remindAt||uxDateTime(new Date(Date.now()+3600000)),{type:'datetime-local',required:true});const status=add(form,'p','','ux-error');const save=add(form,'button','Save reminder','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();if(t.dueDate&&Date.parse(time.value+':00+08:00')>deadlineState(t).at){status.textContent='Set the reminder at or before the deadline.';return;}saveTask({...t,remindAt:time.value});d.close();};if(t.remindAt)button(form,'Remove reminder',()=>{saveTask({...t,remindAt:''});d.close();});d.showModal();}
function uxIdeas(parent,all){
 const ideas=all.filter(t=>t.idea);if(!ideas.length)uxEmpty(parent,'Let your thoughts land here.','Ideas stay here until you choose to turn them into a task.');
 const grid=add(parent,'div',undefined,'ux-idea-grid');for(const t of ideas){const card=add(grid,'article',undefined,'ux-idea-card');add(card,'span','IDEA','ux-eyebrow');add(card,'h3',t.title);if(t.notes!==t.title)add(card,'p',t.notes);const tools=add(card,'div');button(tools,'Turn into task',()=>{const d=plannerDialog('Plan idea','Give this idea a day.');const form=add(d,'form',undefined,'ux-form');const day=studioInput(form,'Plan date',plannerDate,{type:'date',required:true});const save=add(form,'button','Move to plan','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();saveTask({...t,idea:false,template:false,date:day.value});d.close();uxMode='day';choosePlanDate(day.value);};d.showModal();});button(tools,'Edit',()=>uxIdeaEditor(t));button(tools,'Remove',()=>uxArchive(t));}
}
function uxIdeaEditor(t={...newPlannedTask('morning'),template:true,idea:true}){const exists=taskClient.state.tasks.some(item=>item.id===t.id),d=plannerDialog('Idea editor',exists?'Edit idea':'Capture an idea');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');const text=studioInput(form,'Idea',t.notes||t.title,{area:true,max:6000,required:true,placeholder:'An app idea, a question, something worth exploring…'});const save=add(form,'button','Save idea','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();if(!text.value.trim())return;saveTask({...t,title:text.value.trim().split('\n')[0].slice(0,240),notes:text.value});d.close();};d.showModal();text.focus();}

function uxRoutines(parent,all){
 const routines=all.filter(t=>t.routineSteps);if(!routines.length)uxEmpty(parent,'Build your first routine.','Use Add to create a sequence with a time for each step.');
 for(const t of routines){const card=add(parent,'article',undefined,'ux-routine-card');const top=add(card,'header');add(top,'h3',t.title);add(top,'span',t.routineSteps.reduce((n,s)=>n+s.minutes,0)+' min · '+t.routineSteps.length+' steps');const steps=add(card,'ol');for(const step of t.routineSteps){const row=add(steps,'li');add(row,'span',step.title);add(row,'small',step.minutes+' min');}const actions=add(card,'div',undefined,'ux-routine-actions');uxPrimary(actions,'Start routine',()=>uxStartTimer(t.routineSteps));button(actions,'Add to my day',()=>{for(const step of t.routineSteps)saveTask({...newPlannedTask(),title:step.title,minutes:step.minutes,sourceTemplate:t.id,notes:'Routine: '+t.title});youtubeToast('Routine steps added to '+plannerDate+'.');});button(actions,'Edit',()=>uxRoutineEditor(t));button(actions,'Remove',()=>uxArchive(t));}
}
function uxRoutineEditor(initial={}){
 const t=structuredClone(initial),d=plannerDialog('Routine editor',t.id?'Edit routine':'Build a routine'),form=add(d,'form',undefined,'ux-form');d.classList.add('ux-side-panel');const name=studioInput(form,'Routine name',t.title||'',{required:true});const list=add(form,'div',undefined,'ux-routine-editor');let refs=[];
 const draw=(steps)=>{list.replaceChildren();refs=[];for(const [i,step] of steps.entries()){const row=add(list,'div',undefined,'ux-step-edit');const title=add(row,'input');title.value=step.title;title.placeholder='Step '+(i+1);title.setAttribute('aria-label','Step '+(i+1)+' title');title.maxLength=240;title.required=true;const minutes=add(row,'input');minutes.type='number';minutes.value=step.minutes;minutes.min=1;minutes.max=180;minutes.required=true;minutes.setAttribute('aria-label','Step '+(i+1)+' minutes');add(row,'span','min');const up=button(row,'↑',()=>{const steps=readSteps();[steps[i-1],steps[i]]=[steps[i],steps[i-1]];draw(steps);});up.disabled=i===0;up.setAttribute('aria-label','Move step '+(i+1)+' up');const remove=button(row,'×',()=>{const steps=readSteps();steps.splice(i,1);draw(steps);});remove.setAttribute('aria-label','Remove step '+(i+1));refs.push({title,minutes});}};
 const readSteps=()=>refs.map(r=>({title:r.title.value.trim(),minutes:Number(r.minutes.value)}));draw(t.routineSteps||[{title:'',minutes:5}]);button(form,'Add step',()=>{if(refs.length<50)draw([...readSteps(),{title:'',minutes:5}]);});const error=add(form,'p','','ux-error');const save=add(form,'button','Save routine','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();if(!refs.length){error.textContent='Add at least one step.';return;}if(!name.value.trim()||readSteps().some(s=>!s.title))return;const steps=readSteps();saveTask({...newPlannedTask(),...t,title:name.value.trim(),template:true,routineSteps:steps,minutes:Math.min(720,steps.reduce((n,s)=>n+s.minutes,0))});d.close();};d.showModal();name.focus();
}
function uxReminders(parent,all){
 const items=all.filter(t=>t.reminderOnly);if(!items.length)uxEmpty(parent,'What would you like to remember?','A break, a call, a study session, watering the plants—anything.');
 for(const t of items){const row=add(parent,'article',undefined,'ux-reminder-row');const copy=add(row,'div');add(copy,'h3',t.title);add(copy,'p',(t.repeatDays?.length?uxDays.filter(([,n])=>t.repeatDays.includes(n)).map(([name])=>name).join(', '):t.remindAt?.slice(0,10))+' · '+uxClock(t.remindAt));const actions=add(row,'div');button(actions,t.done?'Paused':'Active',()=>saveTask({...t,done:!t.done})).setAttribute('aria-pressed',String(!t.done));button(actions,'Edit',()=>uxReminder(t));button(actions,'Remove',()=>uxArchive(t));}
 const taskReminders=all.filter(t=>!t.reminderOnly&&!t.template&&(t.remindAt||t.notifyAtStart&&t.startTime)&&!taskComplete(t));if(taskReminders.length){const section=add(parent,'section',undefined,'ux-task-group');add(section,'h2','Attached to tasks');for(const t of taskReminders){const row=add(section,'div',undefined,'ux-restore');add(row,'span',t.title+' · '+(t.remindAt?t.remindAt.replace('T',' '):t.date+' '+t.startTime+' · At start'));button(row,'Edit reminder',()=>uxTaskReminder(t));}}

}
function uxReminder(initial={}){
 const t=structuredClone(initial),d=plannerDialog('Reminder editor',t.id?'Edit reminder':'What should we remind you about?'),form=add(d,'form',undefined,'ux-form');d.classList.add('ux-side-panel');const title=studioInput(form,'Reminder',t.title||'',{required:true,placeholder:'Anything you want to remember'});const at=studioInput(form,'When · China time',t.remindAt||uxDateTime(new Date(Date.now()+3600000)),{type:'datetime-local',required:true});const presets=add(form,'div',undefined,'ux-filters');for(const [label,minutes] of [['In 10 min',10],['In 1 hour',60],['Tomorrow',1440]])button(presets,label,()=>{at.value=uxDateTime(new Date(Date.now()+minutes*60000));});
 const repeat=add(form,'label',undefined,'ux-repeat-toggle'),check=add(repeat,'input');check.type='checkbox';check.checked=!!t.repeatDays?.length;add(repeat,'span','Repeat on selected weekdays');const days=add(form,'div',undefined,'ux-weekdays');const selected=new Set(t.repeatDays||[]);for(const [label,n] of uxDays){const b=button(days,label,()=>{selected.has(n)?selected.delete(n):selected.add(n);b.setAttribute('aria-pressed',String(selected.has(n)));});b.setAttribute('aria-pressed',String(selected.has(n)));}days.hidden=!check.checked;check.onchange=()=>{days.hidden=!check.checked;};const error=add(form,'p','','ux-error');const save=add(form,'button','Save reminder','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();if(!title.value.trim())return;if(check.checked&&!selected.size){error.textContent='Choose at least one weekday.';return;}saveTask({...newPlannedTask(),...t,title:title.value.trim(),date:at.value.slice(0,10),minutes:0,reminderOnly:true,remindAt:at.value,repeatDays:check.checked?[...selected]:undefined});d.close();};d.showModal();title.focus();
}
function uxSettings(){const d=plannerDialog('Planner settings','Your workspace');const body=add(d,'div',undefined,'ux-form');button(body,'Storage & backup',()=>window.lifePilot.openStorage());button(body,'Saved task library',()=>{d.close();savedTaskLibrary();});button(body,'Reminder settings & test',()=>{d.close();deadlineReminderSettings();});button(body,'Storage & installation',()=>{d.close();phonePlan();});button(body,'Removed ideas, routines & reminders',()=>{d.close();const archive=plannerDialog('Removed items','Restore something you removed.');for(const t of taskClient.state.tasks.filter(t=>t.archived&&(t.idea||t.routineSteps||t.reminderOnly))){const row=add(archive,'div',undefined,'ux-restore');add(row,'span',t.title);button(row,'Restore',()=>{saveTask({...t,archived:false});archive.close();});}archive.showModal();});d.showModal();}
function uxStartTimer(steps,taskId){
 if(uxTimer?.steps?.length){const d=plannerDialog('Replace timer','A session is already in progress.');add(d,'p','Starting this session will replace your current timer.');button(d,'Keep current session',()=>d.close());uxPrimary(d,'Start new session',()=>{d.close();uxBeginTimer(steps,taskId);});d.showModal();return;}uxBeginTimer(steps,taskId);
}
function uxBeginTimer(steps,taskId){
 try{uxAudio=new (window.AudioContext||window.webkitAudioContext)();void uxAudio.resume();}catch{}
 uxTimer={steps:structuredClone(steps),index:0,remaining:steps[0].minutes*60,endAt:Date.now()+steps[0].minutes*60000,paused:false,taskId,ready:false};write('focus-session',uxTimer);uxRefresh();uxOpenFocus();
}
function uxTimerSeconds(){return uxTimer?.steps?.length?(uxTimer.paused||uxTimer.ready?uxTimer.remaining:Math.max(0,Math.ceil((uxTimer.endAt-Date.now())/1000))):0;}
function uxTimeLabel(n){return Math.floor(n/60).toString().padStart(2,'0')+':'+(n%60).toString().padStart(2,'0');}
function uxPauseTimer(){const remaining=uxTimerSeconds();uxTimer={...uxTimer,remaining,paused:!uxTimer.paused,endAt:Date.now()+remaining*1000};write('focus-session',uxTimer);uxRefresh();}
function uxNextStep(){if(uxTimer.index+1<uxTimer.steps.length){const i=uxTimer.index+1;uxTimer={...uxTimer,index:i,ready:false,remaining:uxTimer.steps[i].minutes*60,endAt:Date.now()+uxTimer.steps[i].minutes*60000,paused:false};write('focus-session',uxTimer);}else{uxTimer={};write('focus-session',uxTimer);}uxRefresh();}
function uxFocusPanel(parent){
 parent.setAttribute('aria-label','Focus timer');add(parent,'p','ONE THING AT A TIME','ux-eyebrow');add(parent,'h2','Find your focus.');
 if(!uxTimer?.steps?.length){add(parent,'p','A little time, fully yours.','ux-focus-subtitle');const clock=add(parent,'div','25:00','ux-timer-face');clock.setAttribute('aria-hidden','true');const form=add(parent,'form',undefined,'ux-timer-setup');const label=add(form,'label','Session length');const minutes=add(label,'input');minutes.type='number';minutes.min=1;minutes.max=180;minutes.value=25;minutes.setAttribute('aria-label','Focus minutes');minutes.oninput=()=>{if(minutes.validity.valid)clock.textContent=uxTimeLabel(Number(minutes.value)*60);};add(label,'span','minutes');const start=add(form,'button','Start focus','ux-primary');start.type='submit';form.onsubmit=e=>{e.preventDefault();uxStartTimer([{title:'Focus session',minutes:Number(minutes.value)}]);};add(parent,'p','Or choose Focus beside a task to work on it.','ux-focus-hint');}
 else{const step=uxTimer.steps[uxTimer.index];add(parent,'p',uxTimer.steps.length>1?'STEP '+(uxTimer.index+1)+' OF '+uxTimer.steps.length:'YOUR CURRENT TASK','ux-timer-step');add(parent,'h3',step.title);const clock=add(parent,'div',uxTimeLabel(uxTimerSeconds()),'ux-timer-face');clock.dataset.focusClock='';clock.setAttribute('role','timer');clock.setAttribute('aria-label','Time remaining');const state=add(parent,'p',uxTimer.ready?'Time’s up. Ready for your next step?':uxTimer.paused?'Paused. Take your time.':'A little progress starts here.','ux-timer-state');state.dataset.focusState='';const controls=add(parent,'div',undefined,'ux-timer-controls');if(!uxTimer.ready)button(controls,uxTimer.paused?'Resume':'Pause',uxPauseTimer);uxPrimary(controls,uxTimer.index+1<uxTimer.steps.length?'Complete step':'Finish session',()=>{if(uxTimer.taskId){const t=taskClient.state.tasks.find(t=>t.id===uxTimer.taskId);if(t&&!taskComplete(t))togglePlannedTask(t);}uxNextStep();});button(parent,'End without completing',()=>{uxTimer={};write('focus-session',uxTimer);uxRefresh();}).className='ux-text-button';if(uxTimer.steps.length>1){const list=add(parent,'ol',undefined,'ux-timer-steps');uxTimer.steps.forEach((s,i)=>{const li=add(list,'li');li.classList.toggle('is-current',i===uxTimer.index);li.classList.toggle('is-finished',i<uxTimer.index);add(li,'span',(i<uxTimer.index?'✓ ':'')+s.title);add(li,'small',s.minutes+'m');});}}
 const links=add(parent,'div',undefined,'ux-focus-links');button(links,'Build a routine',()=>{document.getElementById('ux-focus-dialog')?.close();uxMode='routines';uxRefresh();});button(links,'Capture an idea',()=>{document.getElementById('ux-focus-dialog')?.close();uxMode='ideas';uxRefresh();});
}
setInterval(()=>{
 if(!uxTimer?.steps?.length||uxTimer.paused||uxTimer.ready)return;const remaining=uxTimerSeconds();for(const el of document.querySelectorAll('[data-focus-clock]'))el.textContent=uxTimeLabel(remaining);
 if(remaining===0){uxTimer={...uxTimer,ready:true,remaining:0};write('focus-session',uxTimer);try{if(uxAudio){const o=uxAudio.createOscillator(),g=uxAudio.createGain();o.connect(g);g.connect(uxAudio.destination);g.gain.setValueAtTime(.12,uxAudio.currentTime);g.gain.exponentialRampToValueAtTime(.001,uxAudio.currentTime+.6);o.frequency.value=660;o.start();o.stop(uxAudio.currentTime+.6);}}catch{}youtubeToast('Time’s up: '+uxTimer.steps[uxTimer.index].title);if(document.getElementById('ux-focus-dialog')||currentRoute()==='home'&&!view.querySelector('form:focus-within')&&!document.querySelector('dialog[open]'))uxRefresh();}
},500);

function uxAddLearningVideos(videos,group,source,date=plannerDate){
 const drafts=learningVideoTasks(taskClient.state.tasks,videos,{date,group,source});
 for(const draft of drafts)saveTask(draft);
 youtubeToast(drafts.length?drafts.length+' video'+(drafts.length===1?'':'s')+' added to '+plannerDateLabel(date,{month:'short',day:'numeric'})+'.':'These videos are already in this day’s plan.');
 if(drafts.length)document.getElementById('ux-add-task-panel')?.close();
 return drafts.length;
}
function uxChineseDayVideos(day){
 const seen=new Set();return [...(day.videos||[]),...Object.values(read('video-shelves')).filter(v=>v.group==='chinese'&&v.day===day.day&&!v.archived)].filter(v=>validPlannedVideo(v,'chinese')&&!seen.has(v.id)&&seen.add(v.id));
}
function uxLearningShortcuts(parent){
 const panel=add(parent,'section',undefined,'ux-learning-shortcuts');panel.setAttribute('aria-label','Plan your learning');const header=add(panel,'header');add(header,'h2','Plan your learning');add(header,'span','From your video library');const cards=add(panel,'div',undefined,'ux-learning-cards');
 const chinese=add(cards,'div',undefined,'ux-learning-card');add(chinese,'span','文','ux-learning-icon');const copy=add(chinese,'div',undefined,'ux-learning-copy');add(copy,'h3','Chinese');const days=model.chineseWeek?.days||[];if(days.length){if(!days.some(d=>d.day===uxChinesePlanDay))uxChinesePlanDay=days[0].day;const select=add(copy,'select');select.setAttribute('aria-label','Chinese learning day');for(const day of days){const o=add(select,'option','Day '+day.day+' · '+day.title);o.value=day.day;}select.value=uxChinesePlanDay;
 const meta=add(copy,'p'),actions=add(chinese,'div',undefined,'ux-learning-actions');const dayButton=uxPrimary(actions,'Add day',()=>{const day=days.find(d=>d.day===Number(select.value));uxAddLearningVideos(uxChineseDayVideos(day),'chinese','Chinese · Day '+day.day+' · '+day.title);});button(actions,'Choose a video',()=>uxLearningPicker('chinese',Number(select.value)));
 const update=()=>{uxChinesePlanDay=Number(select.value);write('learning-picker',{chineseDay:uxChinesePlanDay});const day=days.find(d=>d.day===uxChinesePlanDay);const videos=uxChineseDayVideos(day),remaining=learningVideoTasks(taskClient.state.tasks,videos,{date:plannerDate,group:'chinese'}).length;meta.textContent=videos.length+' videos · '+(videos.length-remaining)+' planned';dayButton.textContent=remaining?'Add day':'Day added';dayButton.disabled=!remaining;dayButton.setAttribute('aria-label',(remaining?'Add Chinese day ':'Chinese day already added ')+day.day);};select.onchange=update;update();
 }else add(copy,'p','Your listening days will appear here.');
 const engineering=add(cards,'div',undefined,'ux-learning-card');add(engineering,'span','⌘','ux-learning-icon');const ec=add(engineering,'div',undefined,'ux-learning-copy');add(ec,'h3','Software engineering');add(ec,'p','Choose a lesson from Deep Concepts.');const ea=add(engineering,'div',undefined,'ux-learning-actions');uxPrimary(ea,'Choose a video',()=>uxLearningPicker('systems')).setAttribute('aria-label','Choose software engineering video');
}
function uxLearningPicker(group,dayNumber=uxChinesePlanDay){
 const date=plannerDate,dialog=plannerDialog('Learning videos',group==='chinese'?'Plan your Chinese listening.':'Choose your next engineering lesson.');dialog.classList.add('ux-learning-dialog');const context=add(dialog,'div',undefined,'ux-learning-context');add(context,'p','Adding to '+plannerDateLabel(date));const controls=add(dialog,'div',undefined,'ux-learning-controls');const search=add(controls,'input');search.type='search';search.placeholder='Find a video…';search.setAttribute('aria-label','Search learning videos');
 const filter=add(controls,'select');filter.setAttribute('aria-label',group==='chinese'?'Chinese video day':'Engineering topic');let catalog=[];
 if(group==='chinese'){for(const day of model.chineseWeek?.days||[]){const o=add(filter,'option','Day '+day.day+' · '+day.title);o.value=day.day;for(const video of uxChineseDayVideos(day))catalog.push({video,key:String(day.day),source:'Chinese · Day '+day.day+' · '+day.title});}filter.value=String(dayNumber);}
 else{const all=add(filter,'option','All Deep Concepts');all.value='all';const collections=model.systemsLibrary?.collections||[];for(const c of collections){const o=add(filter,'option',c.title);o.value=c.id;}const videos=model.systemsLibrary?.videos||[];const seen=new Set();for(const c of collections)for(const item of c.learningSequence||[]){const video=videos.find(v=>v.id===item.videoId);if(video){catalog.push({video:{...video,displayTitle:item.title||video.displayTitle},key:c.id,source:'Deep Concepts · '+c.title});seen.add(video.id);}}for(const video of videos)if(!seen.has(video.id))catalog.push({video,key:'other',source:'Deep Concepts'});const personal=Object.values(read('video-shelves')).filter(v=>v.group==='systems'&&!v.archived&&validPlannedVideo(v,'systems')&&!seen.has(v.id));if(personal.length){const option=add(filter,'option','Your added videos');option.value='personal';for(const video of personal)catalog.push({video,key:'personal',source:'Deep Concepts · Your additions'});}}
 const status=add(dialog,'p','','ux-learning-status');status.setAttribute('role','status');const list=add(dialog,'div',undefined,'ux-learning-list');const pager=add(dialog,'div',undefined,'ux-learning-pager');let page=1;
 const draw=()=>{list.replaceChildren();pager.replaceChildren();const q=search.value.trim().toLowerCase(),seen=new Set();const items=catalog.filter(item=>{if(filter.value!=='all'&&item.key!==filter.value)return false;if(![item.video.title,item.video.displayTitle,item.video.creator,item.source].join(' ').toLowerCase().includes(q)||seen.has(item.video.id))return false;seen.add(item.video.id);return true;});const pages=Math.max(1,Math.ceil(items.length/6));page=Math.min(page,pages);status.textContent=items.length+' videos'+(group==='chinese'?' · Choose one, or add the whole day.':'');
 if(group==='chinese'){const day=model.chineseWeek.days.find(d=>String(d.day)===filter.value);const remaining=learningVideoTasks(taskClient.state.tasks,uxChineseDayVideos(day),{date,group}).length;const all=uxPrimary(pager,remaining?'Add all '+remaining+' remaining videos':'Day already added',()=>{uxAddLearningVideos(uxChineseDayVideos(day),group,'Chinese · Day '+day.day+' · '+day.title,date);draw();});all.disabled=!remaining;}
 if(!items.length)add(list,'p','No videos match. Try another topic or search.','ux-learning-status');
 for(const item of items.slice((page-1)*6,page*6)){const {video,source}=item,row=add(list,'article',undefined,'ux-learning-video');const image=add(row,'img');image.src='https://i.ytimg.com/vi/'+video.id+'/mqdefault.jpg';image.alt='';image.loading='lazy';const copy=add(row,'div');add(copy,'h3',video.displayTitle||video.title);add(copy,'p',video.creator||'');add(copy,'small',source+(video.duration?' · '+Math.ceil(video.duration/60)+' min':''));const planned=!learningVideoTasks(taskClient.state.tasks,[video],{date,group}).length;const b=button(row,planned?'Added':'Add',()=>{uxAddLearningVideos([video],group,source,date);draw();});b.disabled=planned;b.className=planned?'':'ux-primary';b.setAttribute('aria-label',(planned?'Already planned: ':'Add video: ')+(video.displayTitle||video.title));}
 if(pages>1){const prev=button(pager,'Previous',()=>{page--;draw();});prev.disabled=page===1;add(pager,'span',page+' / '+pages);const next=button(pager,'Next',()=>{page++;draw();});next.disabled=page===pages;}};
 search.oninput=filter.onchange=()=>{page=1;draw();};draw();dialog.showModal();search.focus();
}

function uxAddTaskPanel(){
 const dialog=plannerDialog('Add task','Add to your day');dialog.id='ux-add-task-panel';dialog.classList.add('ux-side-panel','ux-planner');const parent=add(dialog,'div',undefined,'ux-add-panel-body');add(parent,'p',plannerDateLabel(plannerDate),'ux-panel-date');
 const quick=add(parent,'form',undefined,'ux-capture');const input=add(quick,'input');input.placeholder='Add a task and press Enter…';input.setAttribute('aria-label','New task');input.maxLength=240;input.required=true;
 const submit=add(quick,'button','Add task','ux-primary');submit.type='submit';
 const options=add(quick,'div',undefined,'ux-capture-options');const area=add(options,'select');area.setAttribute('aria-label','Task type');uxTaskTypeOptions(area,uxCapture.taskType||uxStickerForGroup(uxCapture.group)||'personal');
 const part=add(options,'select');part.setAttribute('aria-label','Task day section');for(const p of DAY_PARTS){const o=add(part,'option',p.name);o.value=p.id;}part.value=uxCapture.part||currentPart()||'morning';
 const durationWrap=add(options,'label');const minutes=add(durationWrap,'input');minutes.type='number';minutes.min=1;minutes.max=720;minutes.value=uxCapture.minutes||25;minutes.setAttribute('aria-label','Task minutes');add(durationWrap,'span','min');button(options,'More options',()=>{dialog.close();uxTaskEditor({...newPlannedTask(part.value),...schedule.read(),title:input.value,date:plannerDate,minutes:Number(minutes.value),group:uxGroupForType(area.value)});});
 const schedule=uxScheduleFields(quick,{sticker:area.value},minutes);area.onchange=()=>schedule.setSticker(area.value);const stickerButton=button(options,'☺ Stickers',()=>uxStickerPopup(stickerButton,schedule.read().sticker,id=>schedule.setSticker(id)));stickerButton.setAttribute('aria-label','Open task stickers');stickerButton.setAttribute('aria-haspopup','dialog');
 quick.onchange=()=>{uxCapture={taskType:area.value,group:uxGroupForType(area.value),part:part.value,minutes:Number(minutes.value)||25};write('capture-preferences',uxCapture);};
 quick.onsubmit=e=>{e.preventDefault();if(!quick.reportValidity()||!input.value.trim())return;const title=input.value.trim();if(saveTask({...newPlannedTask(part.value),...schedule.read(),title,date:plannerDate,minutes:Number(minutes.value),group:uxGroupForType(area.value)}))dialog.close();};
 uxLearningShortcuts(parent);
 const extra=add(parent,'div',undefined,'ux-panel-extras');button(extra,'Other videos',()=>{dialog.close();chooseVideos({date:plannerDate});});button(extra,'Saved tasks',()=>{dialog.close();savedTaskLibrary({date:plannerDate});});button(extra,'Training, meals & more',()=>{dialog.close();chooseTaskType(plannerPart,'',plannerDate);});
 dialog.showModal();input.focus();
}
function uxOpenFocus(){const existing=document.getElementById('ux-focus-dialog');if(existing){if(!existing.open)existing.showModal();return;}const dialog=plannerDialog('Focus session','Your focus session');dialog.id='ux-focus-dialog';dialog.classList.add('ux-focus-dialog','ux-planner');const host=add(dialog,'section',undefined,'ux-focus');uxFocusPanel(host);dialog.showModal();}

const uxStickerPalette=[['','＋','Choose sticker'],['quran','☾','Quran'],['chinese','文','Chinese'],['engineering','{ }','Software Engineering'],['ai','✦','AI News'],['exams','✎','Exam Prep'],['personal','❋','Personal'],['health','♡','Health'],['errands','⌂','Errands']];
let uxStickerMotion={id:'',at:0},uxTimeConflicts=new Set();
function uxStickerInfo(task){const [id,icon,name]=uxStickerPalette.find(s=>s[0]===task.sticker)||uxStickerPalette[0];return {id,icon,name};}
function uxPaintTask(row,task){const sticker=uxStickerInfo(task);row.dataset.sticker=sticker.id;row.style.setProperty('--sticker-glyph',JSON.stringify(sticker.icon));if(uxStickerMotion.id===task.id&&performance.now()-uxStickerMotion.at<900){row.classList.add('ux-sticker-reveal');row.style.setProperty('--reveal-delay',-(performance.now()-uxStickerMotion.at)+'ms');}if(uxTimeConflicts.has(task.id))row.classList.add('ux-time-conflict');}
function uxEndTime(task){if(task.endTime)return task.endTime;const [h,m]=task.startTime.split(':').map(Number),end=h*60+m+task.minutes;return Math.floor(end%1440/60).toString().padStart(2,'0')+':'+(end%60).toString().padStart(2,'0')+(end>=1440?' +1d':'');}
function uxDuration(n){return (n>=60?Math.floor(n/60)+'h ':'')+(n%60?n%60+'m':n<60?'0m':'');}
function uxDayTimeSummary(parent,tasks){
 const budget=taskClient.state.settings?.budget||120,s=taskTimeSummary(tasks,budget);uxTimeConflicts=new Set(s.conflicts);const disclosure=add(parent,'details',undefined,'ux-capacity-disclosure');add(disclosure,'summary',uxDuration(s.planned)+' planned · '+(s.over?uxDuration(s.over)+' over capacity':uxDuration(s.free)+' available'));const bar=add(disclosure,'section',undefined,'ux-time-summary');bar.setAttribute('aria-label','Daily time capacity');const booked=add(bar,'div');add(booked,'small','PLANNED');add(booked,'strong',uxDuration(s.planned));const capacity=button(bar,'',uxCapacityEditor);add(capacity,'small','DAILY CAPACITY · EDIT');add(capacity,'strong',uxDuration(budget));const free=add(bar,'div');add(free,'small',s.over?'OVER CAPACITY':'STILL AVAILABLE');add(free,'strong',uxDuration(s.over||s.free));free.className=s.over?'is-over':'';if(s.conflicts.length){const warning=add(bar,'p',s.conflicts.length+' tasks overlap. Adjust their start times.','ux-time-warning');warning.setAttribute('role','status');}if(s.untimed)add(bar,'p',s.untimed+' task'+(s.untimed===1?' has':'s have')+' no start time. Durations still count toward capacity.','ux-time-unscheduled');
}
function uxCapacityEditor(){const d=plannerDialog('Daily capacity','How much time can you give your tasks?');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');add(form,'p','Choose a realistic daily total after sleep, classes, work and breaks.');const minutes=studioInput(form,'Available minutes per day',taskClient.state.settings?.budget||120,{type:'number',required:true});minutes.min=15;minutes.max=720;minutes.step=15;const save=add(form,'button','Save capacity','ux-primary');save.type='submit';form.onsubmit=async e=>{e.preventDefault();await taskClient.budget(Number(minutes.value));d.close();uxRefresh();};d.showModal();}
function uxScheduleFields(parent,t,minutesInput){
 const details=add(parent,'details',undefined,'ux-schedule-fields');details.open=true;add(details,'summary','From–To time & style');const body=add(details,'div',undefined,'ux-form');
 minutesInput.closest('label')?.setAttribute('hidden','');const pair=add(body,'div',undefined,'ux-form-grid');const start=studioInput(pair,'From · China time',t.startTime||'',{type:'time',required:!t.template}),end=studioInput(pair,'To · China time',t.endTime||(t.startTime?uxEndTime(t).slice(0,5):''),{type:'time',required:!t.template});
 const notifyLabel=add(body,'label',undefined,'ux-repeat-toggle'),notify=add(notifyLabel,'input');notify.type='checkbox';notify.checked=!!t.notifyAtStart;add(notifyLabel,'span','Remind me when this task starts');
 const updateTime=()=>{const duration=timeRangeMinutes(start.value,end.value);end.setCustomValidity(start.value&&end.value&&duration===null?'Choose an end time after the start, up to 12 hours.':'');if(duration!==null)minutesInput.value=duration;notify.disabled=!start.value;};start.addEventListener('input',updateTime);end.addEventListener('input',updateTime);updateTime();
 let selected=t.sticker||'';const trigger=button(body,'',()=>uxStickerPopup(trigger,selected,id=>{selected=id;paint();}));trigger.className='ux-sticker-trigger';trigger.setAttribute('aria-haspopup','dialog');const preview=add(body,'article',undefined,'ux-style-preview');const label=studioInput(body,'Custom sticker label · optional',t.stickerLabel||'',{max:40,placeholder:'e.g. Family, Reading, Pastry app'});
 const paint=()=>{preview.replaceChildren();const info=uxStickerInfo({sticker:selected});trigger.textContent=info.icon+' '+info.name+' · Change';trigger.setAttribute('aria-label','Open sticker picker');preview.dataset.sticker=selected;preview.style.setProperty('--sticker-glyph',JSON.stringify(info.icon));add(preview,'span',info.icon+' '+(label.value||info.name),'ux-preview-label');add(preview,'h3',t.title||'Your task, your space.');add(preview,'p','A clear plan. A little room to focus.');preview.classList.remove('ux-sticker-reveal');void preview.offsetWidth;preview.classList.add('ux-sticker-reveal');};
 label.addEventListener('input',paint);paint();
 return {setSticker:id=>{selected=id;paint();},read:()=>({startTime:start.value,endTime:end.value,minutes:Number(minutesInput.value),notifyAtStart:!!start.value&&notify.checked,sticker:selected,stickerLabel:label.value.trim()})};
}
function uxScheduleEditor(task){const t=structuredClone(task),d=plannerDialog('Task style and time','Make space for this task.');d.classList.add('ux-side-panel');const form=add(d,'form',undefined,'ux-form');add(form,'h3',t.title);const minutes=studioInput(form,'Duration · minutes',t.minutes||25,{type:'number',required:true});minutes.min=1;minutes.max=720;const controls=uxScheduleFields(form,t,minutes);form.querySelector('details').open=true;const save=add(form,'button','Apply to task','ux-primary');save.type='submit';form.onsubmit=e=>{e.preventDefault();const draft={...t,...controls.read(),minutes:Number(minutes.value)};uxStickerMotion={id:t.id,at:performance.now()};if(saveTask(draft))d.close();};d.showModal();}

function uxStickerForGroup(group){return {chinese:'chinese',systems:'engineering',ai:'ai',stack:'engineering'}[group]||'';}
function uxGroupForType(type){return {chinese:'chinese',engineering:'systems',ai:'ai'}[type];}
function uxTaskTypeOptions(select,value){for(const [id,icon,name] of uxStickerPalette.filter(s=>s[0])){const o=add(select,'option',name);o.value=id;}select.value=value;}
function uxStickerPopup(anchor,selected,onSelect){
 document.getElementById('ux-sticker-popup')?.remove();const pop=add(anchor.closest('dialog')||document.body,'div',undefined,'ux-sticker-popup');pop.id='ux-sticker-popup';pop.setAttribute('popover','auto');pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Sticker picker');anchor.setAttribute('aria-expanded','true');
 const head=add(pop,'header');add(head,'strong','Stickers');const close=button(head,'×',()=>pop.hidePopover());close.setAttribute('aria-label','Close sticker picker');const search=add(pop,'input');search.type='search';search.placeholder='Search stickers…';search.setAttribute('aria-label','Search stickers');const grid=add(pop,'div',undefined,'ux-sticker-grid');
 const draw=()=>{grid.replaceChildren();const query=search.value.trim().toLowerCase();for(const [id,icon,name] of uxStickerPalette.filter(s=>s[0]&&s[2].toLowerCase().includes(query))){const tile=button(grid,'',()=>{pop.hidePopover();onSelect(id);});tile.dataset.sticker=id;tile.setAttribute('aria-label','Use '+name+' sticker');tile.setAttribute('aria-pressed',String(selected===id));add(tile,'span',icon);add(tile,'small',name);}if(!grid.children.length)add(grid,'p','No matching stickers.','ux-sticker-no-match');};search.oninput=draw;draw();button(pop,'Remove sticker',()=>{pop.hidePopover();onSelect('');}).className='ux-sticker-remove';
 pop.addEventListener('toggle',event=>{if(event.newState==='closed'){anchor.setAttribute('aria-expanded','false');pop.remove();}});pop.showPopover();const r=anchor.getBoundingClientRect(),width=Math.min(340,innerWidth-24),height=Math.min(pop.offsetHeight,innerHeight-24);pop.style.width=width+'px';pop.style.left=Math.max(12,Math.min(r.left,innerWidth-width-12))+'px';pop.style.top=Math.max(12,r.bottom+height+12<innerHeight?r.bottom+8:r.top-height-8)+'px';search.focus();
}

/* planner ux end */


