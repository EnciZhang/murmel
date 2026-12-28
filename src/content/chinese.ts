// Chinese A1-B1, simplified characters. Units are learned in this order. Format:
//   # key | title in German | in English | in the course's language   starts a unit (the key must never change)
//   = 茶 chá | tea                   a word with its pinyin: introduced first, then asked, also for its tones
//   > rule, and 01 T/P/O/S/L lines   as in italian.ts, but with a space between words
// A sentence only appears once all its words were learned, and may only use words from its own or earlier
// units (a test checks this). Pinyin follows textbook spelling (yíxià, bú shì). Numbers and words must never change once published.

export const CHINESE = `
# hallo | Begrüssen & Vorstellen | Greetings & introductions | 问候与介绍
= 你好 nǐ hǎo | hello
= 我 wǒ | I, me
= 你 nǐ | you
= 他 tā | he, him
= 她 tā | she, her
= 是 shì | to be
= 不 bù | not
= 吗 ma | (makes a yes/no question)
= 叫 jiào | to be called
= 什么 shénme | what
= 名字 míngzi | name
= 很 hěn | very
= 高兴 gāoxìng | happy
= 认识 rènshi | to know (a person)
= 谢谢 xièxie | thank you
= 不客气 bú kèqi | you're welcome
= 再见 zàijiàn | goodbye
= 对不起 duìbuqǐ | sorry
= 没关系 méi guānxi | it doesn't matter
> The word order is subject + verb + object, and verbs never change their form.
01 P | 你 {叫} 什么 名字？ | What's your name? | 是; 很; 不
02 O | 我 / 叫 / 安娜。 | My name is Anna.
> 吗 at the end turns a statement into a yes/no question. Nothing else moves.
03 P | 你 是 安娜 {吗}？ | Are you Anna? | 什么; 不; 很
04 O | 他 / 不 / 是 / 安娜。 | He isn't Anna. | | 不 goes directly before the verb.
> Adjectives follow 很 directly, without 是.
05 P | 我 {很} 高兴。 | I'm happy. | 是; 吗; 叫
06 S | 认识 你 很 高兴。 | Nice to meet you.
07 S | 她 叫 什么 名字？ | What's her name?
08 L | 对不起！ 没关系。 | Sorry! No problem.
09 L | 谢谢！ 不客气。 | Thank you! You're welcome.

# zahlen | Zahlen & Preise | Numbers & prices | 数字与价格
= 一 yī | one
= 二 èr | two (counting)
= 两 liǎng | two (of something)
= 三 sān | three
= 四 sì | four
= 五 wǔ | five
= 六 liù | six
= 七 qī | seven
= 八 bā | eight
= 九 jiǔ | nine
= 十 shí | ten
= 百 bǎi | hundred
= 个 gè | (measure word for people and many things)
= 几 jǐ | how many (up to about ten)
= 多少 duōshao | how much, how many
= 钱 qián | money
= 块 kuài | yuan (everyday word)
= 岁 suì | years old
= 这 zhè | this
= 那 nà | that
01 P | 这 个 {多少} 钱？ | How much is this? | 几; 什么; 吗 | Prices are asked with 多少钱.
02 O | 这 个 / 十 / 块 / 钱。 | This costs ten yuan.
03 P | 你 {几} 岁？ | How old are you? (to a child) | 多少; 什么; 两 | 几 is for small numbers, so 几岁 is only for children.
04 S | 我 三 十 五 岁。 | I'm thirty-five years old. | | Thirty-five is "three ten five". Age needs no verb.
05 P | {两} 百 块 钱。 | Two hundred yuan. | 几; 个; 岁 | Before a measure word, "two" is 两. Before 百, both 两 and 二 are used.
06 L | 那 个 八 块 钱。 | That one costs eight yuan.
07 L | 六 十 九。 | Sixty-nine.
08 P | 那 {是} 什么？ | What is that? | 个; 很; 叫

# familie | Familie & Menschen | Family & people | 家庭与人
= 有 yǒu | to have
= 没有 méiyǒu | not to have
= 的 de | (shows possession)
= 家 jiā | home, family
= 人 rén | person
= 爸爸 bàba | dad
= 妈妈 māma | mum
= 哥哥 gēge | older brother
= 姐姐 jiějie | older sister
= 弟弟 dìdi | younger brother
= 妹妹 mèimei | younger sister
= 儿子 érzi | son
= 女儿 nǚ'ér | daughter
= 孩子 háizi | child
= 朋友 péngyou | friend
= 太太 tàitai | wife
= 先生 xiānsheng | husband, Mr
= 我们 wǒmen | we, us
= 他们 tāmen | they, them
= 谁 shéi | who
= 和 hé | and (between nouns)
> 的 links an owner to a thing: 你的名字. With close family it is usually left out: 我妈妈.
01 P | 这 是 我 {的} 朋友。 | This is my friend. | 个; 很; 有
02 P | 她 是 {谁}？ | Who is she? | 什么; 几; 吗 | The question word stays where the answer would be.
> 有 is made negative with 没, never with 不.
03 P | 我 {没有} 孩子。 | I don't have children. | 不; 不是; 是
04 O | 我 / 有 / 两 / 个 / 妹妹。 | I have two younger sisters. | | Number + measure word + noun: 两个妹妹.
05 O | 我 家 / 有 / 四 / 个 / 人。 | There are four people in my family.
06 S | 你 有 孩子 吗？ | Do you have children?
07 S | 他 是 我 先生。 | He is my husband.
08 L | 我 哥哥 有 一 个 女儿。 | My older brother has a daughter.
09 L | 他们 是 我 爸爸 和 妈妈。 | They are my dad and mum.
10 L | 我们 有 一 个 儿子。 | We have a son.

# land | Länder & Sprachen | Countries & languages | 国家与语言
= 中国 Zhōngguó | China
= 瑞士 Ruìshì | Switzerland
= 德国 Déguó | Germany
= 国 guó | country
= 哪 nǎ | which
= 哪儿 nǎr | where
= 说 shuō | to speak, to say
= 会 huì | can (a learned skill)
= 汉语 Hànyǔ | Chinese (language)
= 德语 Déyǔ | German (language)
= 英语 Yīngyǔ | English (language)
= 一点儿 yìdiǎnr | a little
= 住 zhù | to live (somewhere)
= 在 zài | to be at, in
= 学习 xuéxí | to study, to learn
= 老师 lǎoshī | teacher
= 学生 xuésheng | student
= 也 yě | also
= 都 dōu | all, both
01 P | 你 是 {哪} 国 人？ | What nationality are you? | 哪儿; 什么; 谁
02 O | 我 / 是 / 瑞士 / 人。 | I'm Swiss. | | Country + 人 is the nationality.
03 P | 你 住 在 {哪儿}？ | Where do you live? | 哪; 谁; 几
> 会 + verb: something you have learned to do.
04 P | 我 {会} 说 德语。 | I can speak German. | 是; 在; 有
05 O | 我 / 会 / 说 / 一点儿 / 汉语。 | I can speak a little Chinese.
> 也 and 都 always stand before the verb.
06 O | 她 / 也 / 是 / 老师。 | She is a teacher too.
07 P | 我们 {都} 是 学生。 | We are all students. | 和; 的; 个
08 S | 我 在 学习 汉语。 | I'm learning Chinese. | | 在 before a verb means it is happening right now.
09 S | 你 会 说 英语 吗？ | Can you speak English?
10 L | 他 太太 是 中国 人。 | His wife is Chinese.
11 L | 我 朋友 住 在 德国。 | My friend lives in Germany.
12 T | 我 住 在 {瑞士}。 | I live in Switzerland. | Switzerland

# essen | Essen & Trinken | Eating & drinking | 吃与喝
= 吃 chī | to eat
= 喝 hē | to drink
= 想 xiǎng | would like to, to think
= 要 yào | to want
= 喜欢 xǐhuan | to like
= 茶 chá | tea
= 咖啡 kāfēi | coffee
= 水 shuǐ | water
= 啤酒 píjiǔ | beer
= 米饭 mǐfàn | cooked rice
= 面条 miàntiáo | noodles
= 菜 cài | dish, vegetables
= 肉 ròu | meat
= 鱼 yú | fish
= 水果 shuǐguǒ | fruit
= 苹果 píngguǒ | apple
= 好吃 hǎochī | tasty
= 杯 bēi | cup, glass of
= 饭店 fàndiàn | restaurant
= 服务员 fúwùyuán | waiter, waitress
= 还是 háishi | or (in a question)
> 想 + verb is a wish, 要 is more direct.
01 P | 你 想 {喝} 什么？ | What would you like to drink? | 吃; 说; 叫
02 O | 我 / 要 / 一 / 杯 / 咖啡。 | I'd like a coffee. | | Drinks are counted with 杯: 一杯咖啡.
03 P | 三 {杯} 茶。 | Three cups of tea. | 个; 块; 岁
04 P | 你 喝 茶 {还是} 咖啡？ | Would you like tea or coffee? | 和; 也; 都 | "Or" in a question with a choice is 还是.
05 P | 我 {不} 吃 肉。 | I don't eat meat. | 没有; 吗; 的
06 O | 我 / 很 / 喜欢 / 中国 / 菜。 | I like Chinese food a lot.
07 S | 这 个 菜 很 好吃。 | This dish is delicious.
08 S | 你 喜欢 吃 鱼 吗？ | Do you like eating fish?
09 S | 服务员， 我 要 两 杯 啤酒。 | Waiter, two beers, please.
10 L | 我 想 吃 面条。 | I'd like to eat noodles.
11 L | 他 喜欢 吃 水果。 | He likes eating fruit.
12 T | 我 要 一 杯 {水}。 | I'd like a glass of water. | water

# zeit | Zeit & Tage | Time & days | 时间与日期
= 今天 jīntiān | today
= 明天 míngtiān | tomorrow
= 昨天 zuótiān | yesterday
= 现在 xiànzài | now
= 点 diǎn | o'clock
= 半 bàn | half
= 分钟 fēnzhōng | minute
= 早上 zǎoshang | early morning
= 上午 shàngwǔ | morning
= 中午 zhōngwǔ | noon
= 下午 xiàwǔ | afternoon
= 晚上 wǎnshang | evening
= 星期 xīngqī | week
= 星期天 xīngqītiān | Sunday
= 月 yuè | month
= 号 hào | day of the month, number
= 年 nián | year
= 生日 shēngrì | birthday
= 时候 shíhou | time, moment
01 P | 现在 {几} 点？ | What time is it now? | 多少; 什么; 哪
02 O | 现在 / 三 / 点 / 半。 | It's half past three.
03 P | 今天 {星期} 几？ | What day of the week is it? | 点; 号; 年 | Weekdays are numbered: 星期一 is Monday. Sunday is 星期天.
> Time comes before the verb, never at the end: 我明天去.
04 O | 我 / 早上 / 七 / 点 / 喝 / 咖啡。 | I drink coffee at seven in the morning.
05 O | 我们 / 晚上 / 吃 / 面条。 | We're having noodles this evening.
06 P | 你 的 生日 是 几 {月} 几 号？ | When is your birthday? | 点; 年; 岁 | Dates go from big to small: month, then day.
07 S | 你 什么 时候 学习 汉语？ | When do you study Chinese?
08 S | 昨天 是 星期天。 | Yesterday was Sunday.
09 L | 昨天 是 五 月 八 号。 | Yesterday was the eighth of May.
10 L | 现在 是 中午 十 二 点。 | It's twelve noon.
11 L | 我 今天 下午 在 家。 | I'm at home this afternoon.
12 T | {今天} 是 我 的 生日。 | Today is my birthday. | today

# alltag | Alltag & Verben | Daily life & verbs | 日常生活与动词
= 去 qù | to go
= 来 lái | to come
= 回 huí | to return
= 看 kàn | to look, to watch, to read
= 听 tīng | to listen
= 写 xiě | to write
= 读 dú | to read aloud
= 做 zuò | to do, to make
= 睡觉 shuìjiào | to sleep
= 起床 qǐchuáng | to get up
= 工作 gōngzuò | to work, job
= 书 shū | book
= 电视 diànshì | television
= 电影 diànyǐng | film
= 音乐 yīnyuè | music
= 电话 diànhuà | telephone
= 打 dǎ | to hit, to play, to make (a call)
= 每天 měi tiān | every day
= 见 jiàn | to see, to meet
= 本 běn | (measure word for books)
01 P | 我 每天 六 点 {起床}。 | I get up at six every day. | 睡觉; 再见; 电视
02 O | 她 / 喜欢 / 听 / 音乐。 | She likes listening to music.
03 P | 你 晚上 {做} 什么？ | What do you do in the evening? | 叫; 读; 住
04 P | 这 {本} 书 很 好。 | This book is very good. | 个; 杯; 块
05 O | 我 / 晚上 / 在 / 家 / 看 / 电视。 | I watch TV at home in the evening. | | The order is who, when, where, what: 我 晚上 在家 看电视.
06 P | 他 在 {打} 电话。 | He's on the phone. | 听说; 说话; 做
07 S | 你 做 什么 工作？ | What's your job?
08 S | 我 十 一 点 睡觉。 | I go to sleep at eleven.
09 S | 我们 去 看 电影。 | We're going to see a film.
10 L | 你 几 点 回 家？ | What time are you going home?
11 L | 我 妈妈 明天 来 瑞士。 | My mum is coming to Switzerland tomorrow.
12 L | 他 在 写 汉语。 | He's writing Chinese.
13 T | 我 喜欢 看 {书}。 | I like reading books. | book

# unterwegs | Unterwegs & Orte | Getting around & places | 出行与地点
= 怎么 zěnme | how
= 走 zǒu | to walk, to leave
= 坐 zuò | to sit, to go by (transport)
= 火车 huǒchē | train
= 飞机 fēijī | plane
= 公共汽车 gōnggòng qìchē | bus
= 出租车 chūzūchē | taxi
= 车站 chēzhàn | station, stop
= 商店 shāngdiàn | shop
= 学校 xuéxiào | school
= 医院 yīyuàn | hospital
= 银行 yínháng | bank
= 里 lǐ | in, inside
= 上 shàng | on, up
= 下 xià | under, down
= 前面 qiánmiàn | in front
= 后面 hòumiàn | behind
= 旁边 pángbiān | beside
= 左边 zuǒbian | left side
= 右边 yòubian | right side
= 离 lí | away from
= 远 yuǎn | far
= 近 jìn | near
01 P | 火车站 {怎么} 走？ | How do I get to the train station? | 什么; 谁; 多少 | 怎么走 asks for the way.
02 P | 我 {坐} 火车 去 工作。 | I go to work by train. | 走; 打; 在 | First how, then where to: 坐火车去工作.
03 O | 我们 / 坐 / 飞机 / 去 / 中国。 | We're flying to China.
> Place words follow the noun: 商店旁边 is "beside the shop".
04 O | 银行 / 在 / 商店 / 旁边。 | The bank is next to the shop.
05 P | 他 在 学校 {里}。 | He is in the school. | 远; 离; 走
06 P | 我 家 {离} 车站 很 近。 | My home is close to the station. | 在; 去; 是 | A 离 B 远/近: A is far from / near to B.
07 S | 医院 在 哪儿？ | Where is the hospital?
08 S | 学校 离 这儿 远 吗？ | Is the school far from here?
09 L | 商店 在 左边。 | The shop is on the left.
10 L | 我 想 坐 出租车 回 家。 | I'd like to go home by taxi.
11 L | 书 在 电视 后面。 | The book is behind the television.
12 T | 我 坐 {火车}。 | I'm taking the train. | train

# einkaufen | Einkaufen & Farben | Shopping & colours | 购物与颜色
= 买 mǎi | to buy
= 卖 mài | to sell
= 贵 guì | expensive
= 便宜 piányi | cheap
= 太 tài | too
= 了 le | (completed action or change)
= 东西 dōngxi | thing
= 衣服 yīfu | clothes
= 鞋 xié | shoes
= 件 jiàn | (measure word for tops and matters)
= 双 shuāng | pair of
= 大 dà | big
= 小 xiǎo | small
= 红色 hóngsè | red
= 白色 báisè | white
= 黑色 hēisè | black
= 蓝色 lánsè | blue
= 穿 chuān | to wear, to put on
= 漂亮 piàoliang | pretty
= 可以 kěyǐ | may, can
= 试 shì | to try
01 P | 太 贵 {了}！ | Too expensive! | 吗; 的; 很 | 太 + adjective + 了 means "too ..." or "so ...!".
02 P | 我 买 了 一 {件} 衣服。 | I bought a piece of clothing. | 双; 本; 杯
03 P | 这 {双} 鞋 多少 钱？ | How much is this pair of shoes? | 件; 个; 杯
04 O | 我 / 可以 / 试 / 这 件 / 吗？ | May I try this one on?
05 O | 我 / 喜欢 / 蓝色 / 的 / 衣服。 | I like blue clothes. | | A description of two or more syllables is joined to the noun by 的.
06 P | 我 去 商店 {买} 东西。 | I'm going shopping. | 卖; 穿; 试
07 S | 可以 便宜 一点儿 吗？ | Can you make it a bit cheaper?
08 S | 这 件 衣服 太 小 了。 | This top is too small.
09 L | 她 穿 红色 的 鞋。 | She's wearing red shoes.
10 L | 你 的 衣服 很 漂亮。 | Your clothes are pretty.
11 L | 他们 卖 水果。 | They sell fruit.
12 T | 这 个 很 {贵}。 | This is expensive. | expensive

# wetter | Wetter & Gesundheit | Weather & health | 天气与健康
= 天气 tiānqì | weather
= 冷 lěng | cold
= 热 rè | hot
= 下雨 xià yǔ | to rain
= 下雪 xià xuě | to snow
= 怎么样 zěnmeyàng | how is it
= 身体 shēntǐ | body, health
= 头 tóu | head
= 疼 téng | to hurt
= 生病 shēngbìng | to fall ill
= 医生 yīshēng | doctor
= 药 yào | medicine
= 累 lèi | tired
= 休息 xiūxi | to rest
= 应该 yīnggāi | should
= 多 duō | much, many, more
= 少 shǎo | few, little, less
= 觉得 juéde | to feel, to think
= 有点儿 yǒudiǎnr | a bit (unwelcome)
01 P | 今天 天气 {怎么样}？ | What's the weather like today? | 怎么; 什么; 多少
02 P | 今天 {很} 冷。 | It's cold today. | 是; 有; 在 | No 是 before an adjective.
03 O | 明天 / 会 / 下雨 / 吗？ | Will it rain tomorrow? | | 会 also says what will probably happen.
04 O | 我 / 头 / 疼。 | I have a headache. | | Literally "I, the head hurts".
05 P | 你 {应该} 多 休息。 | You should rest more. | 觉得; 有点儿; 喜欢
06 P | 我 {觉得} 很 累。 | I feel tired. | 应该; 认识; 可以
07 P | 今天 {有点儿} 热。 | It's a bit hot today. | 一点儿; 多; 太 | 有点儿 stands before an adjective and sounds like a complaint. 一点儿 comes after it.
08 S | 我 生病 了， 要 看 医生。 | I'm ill and need to see a doctor.
09 S | 多 喝 水！ | Drink plenty of water!
10 L | 昨天 下雪 了。 | It snowed yesterday.
11 L | 你 吃 药 了 吗？ | Have you taken your medicine?
12 L | 他 身体 很 好。 | He is in good health.

# erlebt | Erlebtes: 了 und 过 | Experiences: 了 and 过 | 经历：了和过
= 过 guo | (have ever done)
= 已经 yǐjīng | already
= 还 hái | still, also
= 没 méi | not (past)
= 完 wán | to finish
= 到 dào | to arrive, to
= 旅游 lǚyóu | to travel
= 照片 zhàopiàn | photo
= 告诉 gàosu | to tell
= 问 wèn | to ask
= 知道 zhīdào | to know (a fact)
= 忘 wàng | to forget
= 去年 qùnián | last year
= 以前 yǐqián | before, in the past
= 次 cì | time (how often)
= 北京 Běijīng | Beijing
= 第一 dì yī | first
> Verb + 了: the action is completed. Its negative is 没 + verb, without 了.
01 P | 我 昨天 买 {了} 一 本 书。 | I bought a book yesterday. | 过; 的; 吗
02 P | 我 昨天 {没} 工作。 | I didn't work yesterday. | 不; 了; 还
> Verb + 过: you have had the experience at least once.
03 P | 你 去 {过} 中国 吗？ | Have you ever been to China? | 了; 的; 在
04 O | 我 / 没 / 去 / 过 / 北京。 | I've never been to Beijing.
05 O | 他 / 已经 / 回 / 家 / 了。 | He has already gone home. | | 已经 usually goes together with 了 at the end.
06 P | 我 {还} 没 吃。 | I haven't eaten yet. | 也; 都; 已经 | 还没 means "not yet".
07 O | 我 / 去 / 过 / 两 次 / 中国。 | I've been to China twice. | 去 过 中国 两 次
08 S | 我 做 完 了。 | I've finished it.
09 S | 对不起， 我 忘 了 你 的 名字。 | Sorry, I've forgotten your name.
10 L | 我们 去年 去 旅游 了。 | We went travelling last year.
11 L | 我 不 知道。 | I don't know.
12 L | 以前 我 住 在 德国。 | I used to live in Germany.

# vergleich | Vergleiche & Gründe | Comparisons & reasons | 比较与原因
= 比 bǐ | than (comparison)
= 更 gèng | even more
= 最 zuì | most
= 一样 yíyàng | the same
= 高 gāo | tall, high
= 快 kuài | fast
= 慢 màn | slow
= 新 xīn | new
= 旧 jiù | old (things)
= 难 nán | difficult
= 容易 róngyì | easy
= 有意思 yǒu yìsi | interesting
= 因为 yīnwèi | because
= 所以 suǒyǐ | so, therefore
= 但是 dànshì | but
= 为什么 wèi shénme | why
= 得 de | (links a verb to how it is done)
= 非常 fēicháng | extremely
> A 比 B + adjective: "A is more ... than B". There is no 很 in this pattern.
01 P | 飞机 {比} 火车 快。 | The plane is faster than the train. | 更; 和; 最
02 O | 我 弟弟 / 比 / 我 / 高。 | My younger brother is taller than me.
03 P | 这 个 {最} 好。 | This one is the best. | 比; 得; 所以
04 P | 你 和 我 {一样} 高。 | You are as tall as me. | 更; 比; 最
> 因为 (because) and 所以 (so) are often used together.
05 P | 因为 下雨， {所以} 我 在 家。 | Because it's raining, I'm staying at home. | 但是; 为什么; 还是
06 P | 汉语 很 难， {但是} 很 有意思。 | Chinese is difficult but interesting. | 所以; 因为; 还是
07 P | 你 {为什么} 学习 汉语？ | Why are you learning Chinese? | 因为; 怎么样; 所以
> Verb + 得 + how: 说得很快 is "speaks fast".
08 P | 他 说 {得} 很 快。 | He speaks fast. | 的; 了; 过
09 O | 她 / 汉语 / 说 / 得 / 很 / 好。 | She speaks Chinese very well.
10 S | 请 说 慢 一点儿。 | Please speak a bit more slowly.
11 L | 我 觉得 汉语 不 容易。 | I think Chinese isn't easy.
12 L | 这 本 书 非常 有意思。 | This book is extremely interesting.

# arbeit | Arbeit & Lernen | Work & learning | 工作与学习
= 公司 gōngsī | company
= 上班 shàngbān | to go to work
= 下班 xiàbān | to finish work
= 忙 máng | busy
= 开会 kāihuì | to have a meeting
= 电脑 diànnǎo | computer
= 手机 shǒujī | mobile phone
= 考试 kǎoshì | exam
= 问题 wèntí | question, problem
= 懂 dǒng | to understand
= 帮助 bāngzhù | to help
= 准备 zhǔnbèi | to prepare
= 开始 kāishǐ | to begin
= 给 gěi | to give, for
= 从 cóng | from
= 事 shì | matter, thing to do
= 能 néng | can, to be able to
= 一起 yìqǐ | together
= 再 zài | again
= 一下 yíxià | briefly, a moment
01 O | 我 / 从 八 点 / 工作 / 到 五 点。 | I work from eight to five. | 从 八 点 到 五 点 工作
02 P | 你 {懂} 吗？ | Do you understand? | 忙; 能; 给
03 P | 我 晚上 {给} 你 打 电话。 | I'll call you this evening. | 从; 到; 离 | "To call someone" is 给 + person + 打电话.
04 P | 你 {能} 帮助 我 吗？ | Can you help me? | 懂; 忙; 从
05 P | 请 {再} 说 一 次。 | Please say it once more. | 还; 都; 最
06 O | 我们 / 一起 / 去 / 吃 / 饭， 好 吗？ | Shall we go and eat together?
07 S | 我 有 一 个 问题。 | I have a question.
08 S | 我 今天 很 忙。 | I'm busy today.
09 S | 请 等 一下。 | One moment, please.
10 L | 她 六 点 下班。 | She finishes work at six.
11 L | 我 在 准备 考试。 | I'm preparing for an exam.
12 L | 我 的 手机 在 公司。 | My phone is at the office.
13 L | 考试 几 点 开始？ | What time does the exam start?

# plaene | Pläne & Reisen | Plans & travel | 计划与旅行
= 打算 dǎsuàn | to plan
= 希望 xīwàng | to hope
= 如果 rúguǒ | if
= 就 jiù | then, right away
= 要是 yàoshi | if (spoken)
= 下个月 xià gè yuè | next month
= 明年 míngnián | next year
= 机场 jīchǎng | airport
= 票 piào | ticket
= 张 zhāng | (measure word for flat things)
= 宾馆 bīnguǎn | hotel
= 房间 fángjiān | room
= 护照 hùzhào | passport
= 行李 xíngli | luggage
= 带 dài | to bring along
= 玩 wán | to play, to have fun
= 山 shān | mountain
= 运动 yùndòng | sport, to exercise
= 一边 yìbiān | at the same time (used twice)
= 把 bǎ | (moves the object before the verb)
> 如果 ..., 就 ...: "if ..., then ...". 就 stands directly before the verb of the second part.
01 P | {如果} 下雨， 我们 就 不 去。 | If it rains, we won't go. | 因为; 但是; 所以
02 P | 如果 你 有 时间， {就} 来 我 家。 | If you have time, come to my place. | 都; 也; 还
03 O | 我 / 打算 / 明年 / 去 / 中国。 | I'm planning to go to China next year. | 明年 打算 去 中国
04 P | 我 买 两 {张} 票。 | I'm buying two tickets. | 本; 件; 双
05 P | 我 希望 {能} 去 北京。 | I hope I can go to Beijing. | 把; 就; 从
06 P | 别 忘 了 {带} 护照！ | Don't forget to bring your passport! | 玩; 住; 坐
07 O | 他 / 一边 / 吃 / 饭， 一边 看 电视。 | He watches TV while eating. | | 一边 ... 一边 ... joins two things done at the same time.
> 把 + object + verb + result: what you do with something. 把书给我 is "give me the book".
08 P | 请 {把} 书 给 我。 | Please give me the book. | 从; 离; 比
09 S | 我 想 要 一 个 房间。 | I'd like a room.
10 S | 我们 几 点 到 机场？ | What time do we get to the airport?
11 L | 下个月 我们 去 山 上 玩。 | Next month we're going to the mountains.
12 L | 我 的 行李 在 哪儿？ | Where is my luggage?
13 L | 我 每天 运动 半 个 小时。 | I exercise for half an hour every day.

# jieguo | Ergebnisse: 听懂, 找到 | Results: 听懂, 找到 | 结果补语
= 找 zhǎo | to look for
= 看见 kànjiàn | to see
= 听见 tīngjiàn | to hear
= 清楚 qīngchu | clear
= 错 cuò | wrong
= 对 duì | right, correct; towards
= 字 zì | character (writing)
= 句子 jùzi | sentence
= 作业 zuòyè | homework
= 钥匙 yàoshi | key
= 眼镜 yǎnjìng | glasses
= 终于 zhōngyú | finally
= 刚才 gāngcái | just now
= 记得 jìde | to remember
= 着急 zháojí | anxious, in a hurry
= 吧 ba | (makes a suggestion)
= 呢 ne | (and ...? / where is ...?)
> The result follows the verb directly: 找 is "to look for", 找到 is "to find".
01 P | 我 找 {到} 钥匙 了。 | I've found the key. | 得; 在; 给
02 P | 你 听 {懂} 了 吗？ | Did you understand what you heard? | 错; 完; 给
03 O | 对不起， 我 / 写 / 错 / 了 / 一 个 字。 | Sorry, I've written one character wrong.
04 P | 你 的 作业 做 {完} 了 吗？ | Have you finished your homework? | 懂; 见; 错
> The negative is 没 before the verb, without 了 at the end.
05 P | 对不起， 我 {没} 听 清楚。 | Sorry, I didn't hear that clearly. | 不; 别; 了
06 P | 刚才 我 {看见} 你 弟弟 了。 | I saw your younger brother just now. | 听见; 觉得; 记得 | 见 shows that you really saw or heard it: 看见, 听见.
07 O | 他 / 终于 / 找 / 到 / 工作 / 了。 | He has finally found a job. | | 找到: 到 shows that the search was successful. 终于 stands before the verb.
08 T | 这 个 句子 我 没 看 {懂}。 | I didn't understand this sentence. | to understand
09 S | 别 着急， 慢 慢 说。 | Don't rush, take your time and speak slowly.
10 S | 你 还 记得 他 的 名字 吗？ | Do you still remember his name?
11 L | 我 的 眼镜 呢？ 你 看见 了 吗？ | Where are my glasses? Have you seen them?
12 L | 你 听见 了 吗？ 有 人 叫 你。 | Did you hear that? Someone's calling you.
13 L | 我们 走 吧， 已经 六 点 了。 | Let's go, it's already six o'clock.
14 L | 你 说 得 对， 我 写 错 了。 | You're right, I wrote it wrong.

# fangxiang | Richtungen: hinein, hinaus | Directions: in, out, up, down | 趋向补语
= 进 jìn | to enter
= 出 chū | to go out
= 过来 guòlái | to come over
= 拿 ná | to take, to hold
= 搬 bān | to move (house, things)
= 帮 bāng | to help (someone do something)
= 楼上 lóushàng | upstairs
= 楼下 lóuxià | downstairs
= 电梯 diàntī | lift
= 门 mén | door
= 外面 wàimiàn | outside
= 办公室 bàngōngshì | office
= 突然 tūrán | suddenly
= 跑 pǎo | to run
= 站 zhàn | to stand
= 着 zhe | (shows a state that goes on)
= 马上 mǎshàng | right away
= 一会儿 yíhuìr | a little while
> 来 is towards the speaker, 去 is away from the speaker: 进来 (come in), 进去 (go in).
01 P | 外面 很 冷， 快 进 {来} 吧！ | It's cold outside, come in quickly! (I am inside) | 去; 到; 出
02 P | 我 在 楼上， 你 上 {来} 吧。 | I'm upstairs, come up. | 去; 下; 出
03 P | 他 不 在 办公室， 他 出 {去} 了。 | He isn't in the office, he has gone out. | 来; 进; 里
> A place goes between the verb and 来 or 去: 回家去.
04 O | 他 / 已经 / 回 / 家 / 去 / 了。 | He has already gone back home.
05 O | 她 / 突然 / 跑 / 出 / 去 / 了。 | She suddenly ran out. | | 跑 + 出去: run + out, away from the speaker.
06 P | 你 能 {帮} 我 把 行李 拿 上 去 吗？ | Can you help me take the luggage up? | 从; 到; 离 | 帮 + person + verb: to help someone do something.
07 O | 我 给 你 / 带 / 来 / 了 / 一 本 书。 | I've brought you a book. | | 带来 = bring here. 给 + person stands before the verb.
> Verb + 着 describes a state: 站着 (is standing), 开着 (is on, is open).
08 P | 门 外面 站 {着} 一 个 人。 | There's someone standing outside the door. | 过; 得; 的
09 S | 请 进， 请 坐。 | Please come in and sit down.
10 S | 我们 坐 电梯 上 去 吧。 | Let's take the lift up.
11 S | 他们 去年 搬 家 了。 | They moved house last year.
12 L | 我 在 楼下 等 你。 | I'm waiting for you downstairs.
13 L | 请 等 一会儿， 我 马上 下 来。 | Please wait a moment, I'll be right down.
14 L | 他 拿 着 一 杯 咖啡 走 过来 了。 | He came over holding a cup of coffee.

# bazi | Im Haushalt: 把 | Around the house: 把 | 家务：把字句
= 放 fàng | to put
= 桌子 zhuōzi | table
= 椅子 yǐzi | chair
= 冰箱 bīngxiāng | fridge
= 厨房 chúfáng | kitchen
= 洗 xǐ | to wash
= 手 shǒu | hand
= 碗 wǎn | bowl
= 打扫 dǎsǎo | to clean, to sweep
= 干净 gānjìng | clean
= 灯 dēng | lamp, light
= 关 guān | to close, to switch off
= 开 kāi | to open, to switch on
= 打开 dǎkāi | to open up
= 窗户 chuānghu | window
= 垃圾 lājī | rubbish
= 扔 rēng | to throw away
= 空调 kōngtiáo | air conditioning
= 先 xiān | first (before something else)
= 然后 ránhòu | then, afterwards
> After 把 + object, the verb needs something behind it: a result, a direction or a place.
01 O | 请 / 把 / 灯 / 关 / 上。 | Please switch off the light.
02 P | 她 {把} 菜 放 在 冰箱 里 了。 | She has put the food in the fridge. | 给; 从; 对
03 P | 别 把 书 放 {在} 椅子 上。 | Don't put the books on the chair. | 从; 给; 了
04 P | 我 把 碗 洗 {干净} 了。 | I've washed the bowls clean. | 漂亮; 容易; 高兴
05 O | 你 / 把 / 垃圾 / 扔 / 了 / 吗？ | Have you thrown away the rubbish?
> 没, 别 and 不 stand before 把, not before the verb.
06 P | 对不起， 我 {没} 把 门 关 上。 | Sorry, I didn't close the door. | 过; 得; 吗
07 P | 先 洗 手， {然后} 吃 饭。 | First wash your hands, then eat. | 因为; 还是; 但是 | 先 ... 然后 ...: first ..., then ...
08 T | 太 热 了， 请 把 窗户 {打开}。 | It's too hot, please open the window. | to open up | 把 + object + verb + result: 把窗户打开.
09 S | 我 把 钥匙 忘 在 家 里 了。 | I've left my key at home.
10 S | 你 把 手机 放 在 哪儿 了？ | Where did you put your phone?
11 S | 请 把 空调 关 上。 | Please switch off the air conditioning.
12 L | 星期天 我们 一起 打扫 房间。 | On Sunday we clean the rooms together.
13 L | 厨房 里 的 灯 还 开 着。 | The light in the kitchen is still on.
14 L | 桌子 上 放 着 两 杯 茶。 | There are two cups of tea on the table.

# bei | Pech gehabt: 被 | Bad luck: 被 | 倒霉的一天：被字句
= 被 bèi | by (someone), was ...
= 丢 diū | to lose (a thing)
= 偷 tōu | to steal
= 坏 huài | broken, bad
= 自行车 zìxíngchē | bicycle
= 钱包 qiánbāo | wallet
= 警察 jǐngchá | police
= 修 xiū | to repair
= 路 lù | road, way
= 小心 xiǎoxīn | to be careful
= 发现 fāxiàn | to discover, to notice
= 借 jiè | to borrow, to lend
= 雨伞 yǔsǎn | umbrella
= 蛋糕 dàngāo | cake
= 迟到 chídào | to be late
= 堵车 dǔchē | traffic jam
= 糟糕 zāogāo | awful, oh no
= 只好 zhǐhǎo | to have no choice but to
> Thing + 被 + (person) + verb + result: something was done to it, often something unwelcome.
01 P | 我 的 自行车 {被} 偷 了。 | My bicycle was stolen. | 把; 从; 比
02 O | 我 的 钱包 / 被 / 人 / 偷 / 走 / 了。 | My wallet was stolen by someone.
03 P | 雨伞 被 弟弟 拿 {走} 了。 | The umbrella was taken by my younger brother. | 在; 给; 得
04 O | 蛋糕 / 被 / 孩子 / 吃 / 完 / 了。 | The cake has been eaten up by the children.
> 把 looks at the person who does it, 被 at the thing it happens to.
05 P | 我 {把} 手机 丢 了。 | I've lost my mobile phone. | 被; 比; 得
06 P | 因为 堵车， 所以 我 {迟到} 了。 | I was late because of a traffic jam. | 发现; 小心; 修 | 堵车 = to be stuck in traffic. 迟到 = to arrive late.
07 P | 没有 公共汽车 了， 我 {只好} 走 回 家。 | There were no more buses, so I had no choice but to walk home. | 刚才; 非常; 终于 | 只好 + verb: there is no other choice.
08 T | 我 的 电脑 {坏} 了。 | My computer is broken. | broken | 坏了 = broken, no longer working.
09 S | 糟糕， 我 的 护照 丢 了！ | Oh no, I've lost my passport!
10 S | 对不起， 我 迟到 了。 | Sorry I'm late.
11 S | 路 上 小心！ | Take care on the way!
12 L | 我 发现 门 没 关 上。 | I noticed that the door wasn't closed.
13 L | 你 能 借 我 一点儿 钱 吗？ | Can you lend me a little money?
14 L | 自行车 已经 修 好 了。 | The bicycle has already been repaired.
15 L | 警察 问 了 我 很 多 问题。 | The police asked me a lot of questions.

# keneng | Können und nicht können: 听不懂 | Can and can't: 听不懂 | 可能补语
= 声音 shēngyīn | sound, voice
= 这么 zhème | so, this (much)
= 记 jì | to memorise, to note
= 睡不着 shuì bu zháo | can't fall asleep
= 练习 liànxí | to practise
= 复习 fùxí | to revise
= 提高 tígāo | to improve
= 水平 shuǐpíng | level
= 流利 liúlì | fluent
= 语法 yǔfǎ | grammar
= 发音 fāyīn | pronunciation
= 大声 dàshēng | loudly
= 最近 zuìjìn | recently
= 简单 jiǎndān | simple
= 够 gòu | enough
= 一定 yídìng | definitely
> Between the verb and its result, 得 means "can" and 不 means "can't": 听得懂, 听不懂.
01 P | 声音 太 小， 我 听 {不} 清楚。 | The sound is too low, I can't hear it clearly. | 没; 别; 得
02 P | 这么 多 菜， 我们 吃 不 {完}。 | So much food, we can't finish it. | 懂; 见; 错
03 P | 你 看 {得} 懂 这 个 字 吗？ | Can you understand this character? | 的; 了; 过
04 O | 他 说 得 太 快， / 我 / 听 / 不 / 懂。 | He speaks too fast, I can't understand him.
05 P | 门 打 不 {开}。 | The door won't open. | 见; 完; 懂
06 P | 这么 多 名字， 我 记 不 {住}。 | So many names, I can't remember them. | 见; 懂; 开
> The time something takes stands after the verb and before the object: 练习半个小时汉语.
07 O | 我 / 每天 / 练习 / 半 个 小时 / 汉语。 | I practise Chinese for half an hour every day.
08 T | 她 汉语 说 得 很 {流利}。 | She speaks Chinese fluently. | fluent | After 得 you say how someone does something: 说得很流利.
09 S | 请 大声 一点儿。 | A bit louder, please.
10 S | 我 想 提高 我 的 汉语 水平。 | I'd like to improve my level of Chinese.
11 S | 我 最近 晚上 睡不着。 | Recently I can't fall asleep at night.
12 L | 语法 不 难， 但是 要 多 练习。 | The grammar isn't difficult, but you have to practise a lot.
13 L | 这 个 句子 很 简单， 你 一定 看 得 懂。 | This sentence is simple, you can definitely understand it.
14 L | 他 的 发音 很 清楚。 | His pronunciation is very clear.
15 L | 考试 以前 要 复习。 | You have to revise before an exam.
16 L | 我 带 的 钱 不 够。 | I haven't brought enough money.

# shijian | Zeit und Dauer: 就 und 才 | Time and duration: 就 and 才 | 时间：就和才
= 才 cái | only then, not until
= 刚 gāng | just, only just
= 久 jiǔ | long (time)
= 以后 yǐhòu | after, later
= 经常 jīngcháng | often
= 有时候 yǒu shíhou | sometimes
= 从来 cónglái | (with 没 or 不) never
= 周末 zhōumò | weekend
= 结婚 jiéhūn | to get married
= 毕业 bìyè | to graduate
= 一直 yìzhí | all the time; straight on
= 起飞 qǐfēi | to take off (plane)
= 习惯 xíguàn | habit, to be used to
= 快要 kuàiyào | about to
> A length of time with 了 at the end means it is still going on: 已经三年了.
01 P | 我 学习 汉语 已经 三 年 {了}。 | I've been learning Chinese for three years now. | 过; 的; 着
02 O | 我们 / 等 / 了 / 一 个 小时。 | We waited for an hour.
03 P | 你 来 瑞士 多 {久} 了？ | How long have you been in Switzerland? | 远; 高; 快
> 就 means earlier or sooner than expected, 才 means later than expected. After 才 there is no 了.
04 P | 他 昨天 十 二 点 {才} 睡觉。 | He didn't go to bed until twelve yesterday. | 就; 再; 更
05 P | 她 今天 五 点 {就} 起床 了。 | She was already up at five today. | 才; 再; 更
> 一 ... 就 ...: as soon as ..., ...
06 P | 我 一 下班 {就} 回 家。 | I go home as soon as I finish work. | 才; 也; 还
07 O | 飞机 / 快要 / 起飞 / 了。 | The plane is about to take off.
08 P | 我 {从来} 没 去 过 北京。 | I've never been to Beijing. | 经常; 一直; 有时候 | 从来没 + verb + 过: never before. 从来不 + verb: never, as a habit.
09 O | 他 / 一直 / 住 / 在 / 北京。 | He has always lived in Beijing. | | 一直 stands before the verb: all the time, without a break.
10 T | 下班 {以后} 我 去 买 东西。 | After work I'm going shopping. | after | 以后 comes after the event: 下班以后.
11 S | 好 久 不 见， 你 怎么样？ | Long time no see, how are you?
12 S | 我 已经 习惯 了。 | I've already got used to it.
13 L | 他们 刚 结婚。 | They've just got married.
14 L | 周末 我 有时候 去 看 电影。 | At the weekend I sometimes go to the cinema.
15 L | 毕业 以后 你 想 做 什么？ | What do you want to do after you graduate?
16 L | 我们 经常 一起 吃 饭。 | We often eat together.

# lianjie | Sätze verbinden | Linking sentences | 连接句子
= 虽然 suīrán | although
= 不但 búdàn | not only
= 而且 érqiě | but also, moreover
= 除了 chúle | except, besides
= 以外 yǐwài | (closes a phrase with 除了)
= 只要 zhǐyào | as long as
= 只有 zhǐyǒu | only (if)
= 或者 huòzhě | or (in statements)
= 其实 qíshí | actually
= 不过 búguò | however
= 最后 zuìhòu | in the end, last
= 决定 juédìng | to decide
= 别人 biérén | other people
= 努力 nǔlì | hard-working, to make an effort
= 机会 jīhuì | opportunity
= 成功 chénggōng | to succeed, success
= 聪明 cōngming | clever
> These come in pairs: 虽然 ... 但是 (although), 不但 ... 而且 (not only ... but also).
01 P | {虽然} 很 累， 但是 我 很 高兴。 | I'm tired but happy. | 因为; 如果; 除了
02 P | 他 不但 会 说 英语， {而且} 会 说 汉语。 | He speaks not only English but also Chinese. | 或者; 所以; 因为
> 除了 ... 以外, ... 都: "except". 除了 ... 以外, ... 还 or 也: "besides".
03 P | {除了} 星期天 以外， 我 每天 都 工作。 | I work every day except Sunday. | 虽然; 只要; 因为
> 只要 ... 就: as long as, that is enough. 只有 ... 才: only if, there is no other way.
04 P | 只要 你 努力， {就} 能 成功。 | As long as you make an effort, you can succeed. | 才; 但是; 或者
05 P | 只有 多 练习， {才} 能 说 得 流利。 | Only if you practise a lot can you speak fluently. | 就; 还; 都
06 P | 周末 我 看 书 {或者} 听 音乐。 | At the weekend I read or listen to music. | 还是; 所以; 不过 | 还是 means "or" only in questions with a choice.
07 O | 其实 / 我 / 不 / 喜欢 / 喝 / 咖啡。 | Actually I don't like drinking coffee. | | 其实 can open the sentence: actually, in fact.
08 O | 她 / 不但 / 聪明， / 而且 / 很 / 努力。 | She's not only clever but also hard-working. | | 不但 ... 而且 ...: not only ... but also.
09 T | 我 很 想 去， {不过|但是} 我 没有 时间。 | I'd really like to go, however I don't have time. | however | 不过 and 但是 both mean "but". 不过 is a little softer.
10 S | 这 是 一 个 好 机会。 | This is a good opportunity.
11 S | 我 还 没 决定。 | I haven't decided yet.
12 L | 除了 汉语 以外， 他 还 会 说 德语。 | Besides Chinese, he also speaks German.
13 L | 最后 我们 决定 坐 火车 去。 | In the end we decided to go by train.
14 L | 别人 都 走 了， 只有 他 还 在。 | Everyone else has left, only he is still here.
15 L | 虽然 下雨， 但是 我们 还 想 去。 | Although it's raining, we still want to go.

# bianhua | Mehr und mehr: Vergleiche | More and more: comparisons | 越来越：比较与变化
= 越来越 yuè lái yuè | more and more
= 越 yuè | the more (used twice)
= 那么 nàme | so, as (... as that)
= 比较 bǐjiào | rather, quite
= 差不多 chàbuduō | almost, about the same
= 城市 chéngshì | city
= 农村 nóngcūn | countryside
= 房子 fángzi | house
= 安静 ānjìng | quiet
= 热闹 rènao | lively
= 方便 fāngbiàn | convenient
= 年轻 niánqīng | young
= 变化 biànhuà | change
= 人口 rénkǒu | population
= 季节 jìjié | season
= 春天 chūntiān | spring
= 夏天 xiàtiān | summer
= 冬天 dōngtiān | winter
= 暖和 nuǎnhuo | warm
> 越来越 + adjective: more and more. 越 A 越 B: the more A, the more B.
01 P | 天气 {越来越} 冷 了。 | The weather is getting colder and colder. | 差不多; 那么; 比较
02 P | 她 越 说 {越} 快。 | The more she talks, the faster she gets. | 更; 最; 比
> A 没有 B 那么 + adjective: A is not as ... as B.
03 P | 农村 {没有} 城市 那么 方便。 | The countryside isn't as convenient as the city. | 不; 别; 比
> How big the difference is goes after the adjective: 贵得多 (much more expensive), 大三岁 (three years older).
04 P | 这 个 房子 比 那 个 贵 得 {多}。 | This house is much more expensive than that one. | 很; 更; 最
05 P | 我 比 他 {大} 三 岁。 | I'm three years older than him. | 高; 多; 远 | Age is compared with 大 and 小.
06 O | 冬天 / 没有 / 夏天 / 那么 / 热闹。 | Winter isn't as lively as summer. | | A 没有 B 那么 + adjective: A is not as ... as B.
07 P | 这 两 个 城市 {差不多} 大。 | These two cities are about the same size. | 越来越; 那么; 最 | 差不多 + adjective: about equally.
08 T | 住 在 这儿 {比较} 安静。 | It's rather quiet living here. | rather | 比较 before an adjective: rather, quite.
09 O | 瑞士 / 比 / 中国 / 小 / 得 / 多。 | Switzerland is much smaller than China.
10 S | 你 最 喜欢 什么 季节？ | Which season do you like best?
11 S | 我 觉得 住 在 城市 里 更 方便。 | I think living in the city is more convenient.
12 L | 春天 来 了， 天气 越来越 暖和。 | Spring is here and the weather is getting warmer and warmer.
13 L | 北京 的 变化 很 大。 | Beijing has changed a lot.
14 L | 城市 的 人口 越来越 多。 | The population of the city keeps growing.
15 L | 他 比 我 年轻 得 多。 | He's much younger than me.

# zhichang | Im Büro | At the office | 职场
= 经理 jīnglǐ | manager
= 同事 tóngshì | colleague
= 面试 miànshì | interview
= 经验 jīngyàn | experience
= 工资 gōngzī | salary
= 合同 hétong | contract
= 加班 jiābān | to work overtime
= 请假 qǐngjià | to ask for time off
= 出差 chūchāi | to go on a business trip
= 邮件 yóujiàn | email
= 发 fā | to send
= 客户 kèhù | client
= 会议 huìyì | meeting
= 计划 jìhuà | plan
= 负责 fùzé | to be responsible for
= 解决 jiějué | to solve
= 让 ràng | to let, to have (someone do)
= 关于 guānyú | about, concerning
= 满意 mǎnyì | satisfied
= 压力 yālì | pressure, stress
= 不好意思 bù hǎoyìsi | excuse me, sorry (mild)
> 让 + person + verb: to have or let someone do something.
01 P | 经理 {让} 我 明天 去 出差。 | The manager is sending me on a business trip tomorrow. | 被; 把; 从
02 P | 我 {给} 客户 发 了 一 个 邮件。 | I sent the client an email. | 把; 从; 比 | 给 + person + 发邮件: to send someone an email.
03 O | 她 / 负责 / 这 个 / 计划。 | She is responsible for this plan. | | 负责 + thing: to be responsible for something, without a preposition.
04 O | 我 / 明天 / 想 / 请假。 | I'd like to take tomorrow off. | 想 明天 请假 | 请假 = to ask for time off.
05 P | 会议 {从} 两 点 开始。 | The meeting starts at two. | 到; 离; 给 | 从 + time + 开始: to start at.
06 P | 这 是 一 本 {关于} 工作 的 书。 | This is a book about work. | 因为; 除了; 虽然 | 关于 + topic + 的: about a topic.
07 T | 我们 应该 一起 {解决} 这 个 问题。 | We should solve this problem together. | to solve | 解决问题 = to solve a problem.
> 对 + thing + 很满意: satisfied with something.
08 P | 我 {对} 我 的 工作 很 满意。 | I'm very satisfied with my job. | 给; 从; 让
09 S | 我 有 五 年 的 工作 经验。 | I have five years of work experience.
10 S | 不好意思， 我 今天 要 加班。 | Sorry, I have to work overtime today.
11 S | 你 看 到 我 的 邮件 了 吗？ | Have you seen my email?
12 L | 我 明天 有 一 个 面试。 | I have an interview tomorrow.
13 L | 我 的 同事 都 很 努力。 | My colleagues are all hard-working.
14 L | 最近 工作 压力 很 大。 | There's been a lot of pressure at work recently.
15 L | 合同 上 写 着 工资 是 多少。 | The contract says how much the salary is.

# kanfa | Die eigene Meinung | Giving your opinion | 看法与意见
= 认为 rènwéi | to think, to be of the opinion
= 同意 tóngyì | to agree
= 意见 yìjiàn | opinion
= 道理 dàoli | sense, reason
= 感兴趣 gǎn xìngqù | to be interested
= 文化 wénhuà | culture
= 历史 lìshǐ | history
= 新闻 xīnwén | news
= 环境 huánjìng | environment
= 保护 bǎohù | to protect
= 重要 zhòngyào | important
= 影响 yǐngxiǎng | influence
= 健康 jiànkāng | healthy, health
= 抽烟 chōuyān | to smoke
= 网上 wǎngshàng | online
= 了解 liǎojiě | to understand, to find out about
= 可能 kěnéng | maybe, possible
= 必须 bìxū | must
= 好像 hǎoxiàng | to seem, as if
= 为了 wèile | in order to, for
> 对 + thing + 感兴趣: to be interested in something.
01 P | 我 {对} 中国 历史 很 感兴趣。 | I'm very interested in Chinese history. | 给; 从; 在
02 P | 我 {不} 同意 你 的 意见。 | I don't agree with your opinion. | 过; 别; 了 | 同意 is negated with 不: 不同意.
03 P | 我 {认为} 健康 最 重要。 | I think health is the most important thing. | 解决; 影响; 保护 | 认为 introduces a considered opinion. It is more formal than 觉得.
04 O | 抽烟 / 对 / 身体 / 不 / 好。 | Smoking is bad for your health.
05 O | 我们 / 必须 / 保护 / 环境。 | We must protect the environment. | | 必须 + verb: must.
06 P | 他 今天 没 来， {可能} 生病 了。 | He didn't come today, maybe he's ill. | 必须; 虽然; 或者 | 可能 can open the sentence: maybe.
07 P | {好像} 要 下雨 了。 | It looks like it's going to rain. | 必须; 虽然; 同意 | 好像 = it seems, it looks as if.
08 T | 这 件 事 对 我 很 {重要}。 | This matter is very important to me. | important | 对 + person + 很重要: important to someone.
09 P | {为了} 健康， 他 不 抽烟 了。 | He has stopped smoking for his health. | 除了; 虽然; 好像 | 不 + verb + 了: no longer.
10 S | 你 对 什么 感兴趣？ | What are you interested in?
11 S | 我 觉得 你 说 得 很 有 道理。 | I think what you say makes a lot of sense.
12 S | 我 想 多 了解 中国 文化。 | I'd like to find out more about Chinese culture.
13 L | 我 在 网上 看 到 了 这 个 新闻。 | I saw this news online.
14 L | 手机 对 孩子 的 影响 很 大。 | Mobile phones have a big influence on children.
15 L | 你 也 同意 这 个 计划 吗？ | Do you agree with this plan too?
`

/** Words used in sentences but not taught as cards of their own. */
export const EXTRA: Record<string, string> = {
  安娜: 'Ānnà', 不是: 'bú shì', 听说: 'tīngshuō', 说话: 'shuōhuà', 好: 'hǎo', 请: 'qǐng', 等: 'děng', 饭: 'fàn',
  火车站: 'huǒchēzhàn', 这儿: 'zhèr', 时间: 'shíjiān', 小时: 'xiǎoshí', 别: 'bié',
}
