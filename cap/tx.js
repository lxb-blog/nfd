// ===== CapyPlayer 组件：糖心 Vlog（txxkl7s60j.com）=====
// 说明：本组件不直连源站，所有 /txapi、/image、/options、/playurl 均调用现有
//      糖心后台 tx.siyouyun.eu.org，后台代码与 Rex 版共用，无需改动后台。
var WidgetMetadata = {
  "id": "com.capy.txxkl7s60j",
  "title": "糖心Vlog",
  "version": "1.0.3",
  "description": "糖心Vlog（CapyPlayer 版，复用现有糖心后台）",
  "author": "李小白",
  "site": "https://txxkl7s60j.com",
  "timeoutSeconds": 60,
  "retryCount": 1,
  "globalParams": [
    {
      "name": "token",
      "type": "string",
      "label": "站点 Token（可选，留空自动游客登录）",
      "defaultValue": ""
    },
    {
      "name": "play_domain",
      "type": "string",
      "label": "播放域名（可选，留空用默认）",
      "description": "留空使用默认；可填官方备用线路，默认域名被地区屏蔽时用于切换",
      "defaultValue": ""
    },
    {
      "name": "play_mode",
      "type": "enum",
      "label": "解析方式",
      "defaultValue": "phone",
      "enumOptions": [
        {
          "title": "手机端解析（默认）",
          "value": "phone"
        },
        {
          "title": "服务器解析（省手机流量）",
          "value": "server"
        }
      ]
    }
  ],
  "modules": [
    {
      "id": "home",
      "title": "首页精选",
      "type": "media_list",
      "functionName": "loadHome",
      "cacheDuration": 0,
      "params": [
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "糖心vlog ❤️ 专注原创100年",
              "value": "1"
            },
            {
              "title": "新人驾到—糖心宝藏新人✨",
              "value": "3"
            },
            {
              "title": "糖心探花—大神偷拍实录",
              "value": "4"
            },
            {
              "title": "糖心次元—Coser少女天花板",
              "value": "5"
            },
            {
              "title": "糖心福利姬—肤白鲍美水多",
              "value": "8"
            },
            {
              "title": "糖心虐爱—唤醒奴性基因",
              "value": "9"
            },
            {
              "title": "糖心企划—心愿剧情定制",
              "value": "12"
            },
            {
              "title": "糖心爆款—糖友大力推荐",
              "value": "23"
            },
            {
              "title": "糖心乱伦—爸爸内射给我",
              "value": "238"
            },
            {
              "title": "糖心福利—暖心博主免费放送",
              "value": "241"
            },
            {
              "title": "糖心Vloger—发现更多精彩💯",
              "value": "244"
            },
            {
              "title": "糖心奶牛—喝奶时间到🍬",
              "value": "253"
            },
            {
              "title": "糖心红杏—性瘾女神偷吃日记",
              "value": "254"
            }
          ]
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch1",
      "title": "频道 · 精选",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "1"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "糖心vlog ❤️ 专注原创100年",
              "value": "1"
            },
            {
              "title": "新人驾到—糖心宝藏新人✨",
              "value": "3"
            },
            {
              "title": "糖心探花—大神偷拍实录",
              "value": "4"
            },
            {
              "title": "糖心次元—Coser少女天花板",
              "value": "5"
            },
            {
              "title": "糖心福利姬—肤白鲍美水多",
              "value": "8"
            },
            {
              "title": "糖心虐爱—唤醒奴性基因",
              "value": "9"
            },
            {
              "title": "糖心企划—心愿剧情定制",
              "value": "12"
            },
            {
              "title": "糖心爆款—糖友大力推荐",
              "value": "23"
            },
            {
              "title": "糖心乱伦—爸爸内射给我",
              "value": "238"
            },
            {
              "title": "糖心福利—暖心博主免费放送",
              "value": "241"
            },
            {
              "title": "糖心Vloger—发现更多精彩💯",
              "value": "244"
            },
            {
              "title": "糖心奶牛—喝奶时间到🍬",
              "value": "253"
            },
            {
              "title": "糖心红杏—性瘾女神偷吃日记",
              "value": "254"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch2",
      "title": "频道 · 最新",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "2"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "反差母狗—白天女神 晚上母狗",
              "value": "6"
            },
            {
              "title": "国产院线—免费好看不烧心",
              "value": "19"
            },
            {
              "title": "每晚22:00准时更新  每天都有新发现",
              "value": "21"
            },
            {
              "title": "国产小视频—越刷越带劲",
              "value": "22"
            },
            {
              "title": "连线裸聊—网络骚货1V1",
              "value": "240"
            },
            {
              "title": "东北热—中国人自己的“东京热”",
              "value": "245"
            },
            {
              "title": "国产精品—天生の精盆肉便器",
              "value": "255"
            },
            {
              "title": "黑料情报局—吃瓜第一线",
              "value": "256"
            },
            {
              "title": "国产乱伦—血亲诱惑 禁忌之恋",
              "value": "257"
            },
            {
              "title": "糖心给你不一样的故事",
              "value": "258"
            },
            {
              "title": "美乳女神—比你头都大一把抓不下",
              "value": "259"
            },
            {
              "title": "绿帽人妻—隔壁老王修水管",
              "value": "260"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch4",
      "title": "频道 · 原创",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "4"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "白虎喵",
              "value": "37"
            },
            {
              "title": "菠萝啤beer",
              "value": "38"
            },
            {
              "title": "梓怡学妹",
              "value": "39"
            },
            {
              "title": "Nanataipei",
              "value": "40"
            },
            {
              "title": "桥本香菜",
              "value": "41"
            },
            {
              "title": "饼干姐姐",
              "value": "43"
            },
            {
              "title": "小欣奈",
              "value": "44"
            },
            {
              "title": "捅主任",
              "value": "46"
            },
            {
              "title": "水冰月",
              "value": "47"
            },
            {
              "title": "锅锅酱",
              "value": "50"
            },
            {
              "title": "Make性专家",
              "value": "51"
            },
            {
              "title": "冉冉学姐",
              "value": "52"
            },
            {
              "title": "鸡教练",
              "value": "53"
            },
            {
              "title": "唐伯虎",
              "value": "55"
            },
            {
              "title": "香菜公主",
              "value": "58"
            },
            {
              "title": "奶茶妹妹",
              "value": "60"
            },
            {
              "title": "猫宝宝",
              "value": "61"
            },
            {
              "title": "美奈",
              "value": "65"
            },
            {
              "title": "萌宅卡",
              "value": "184"
            },
            {
              "title": "西野加奈",
              "value": "185"
            },
            {
              "title": "兔美酱",
              "value": "186"
            },
            {
              "title": "糖心女郎",
              "value": "187"
            },
            {
              "title": "鳗鱼烧",
              "value": "188"
            },
            {
              "title": "喵叽小糯",
              "value": "189"
            },
            {
              "title": "白菜妹妹",
              "value": "190"
            },
            {
              "title": "悠悠米",
              "value": "191"
            },
            {
              "title": "嫩小兔",
              "value": "192"
            },
            {
              "title": "琳琳学妹",
              "value": "193"
            },
            {
              "title": "白日梦想家",
              "value": "194"
            },
            {
              "title": "兮兮baby",
              "value": "195"
            },
            {
              "title": "星野兔",
              "value": "196"
            },
            {
              "title": "小向喵",
              "value": "198"
            },
            {
              "title": "樱井香乃",
              "value": "199"
            },
            {
              "title": "菠萝包",
              "value": "201"
            },
            {
              "title": "白婉婉",
              "value": "202"
            },
            {
              "title": "何美绪",
              "value": "203"
            },
            {
              "title": "萧初夏",
              "value": "204"
            },
            {
              "title": "雪碧哇塞",
              "value": "205"
            },
            {
              "title": "晚柠学姐",
              "value": "206"
            },
            {
              "title": "抹茶千层",
              "value": "207"
            },
            {
              "title": "爱吃雪糕",
              "value": "208"
            },
            {
              "title": "林婉婉",
              "value": "209"
            },
            {
              "title": "诺诺",
              "value": "210"
            },
            {
              "title": "小羊mm",
              "value": "211"
            },
            {
              "title": "苏小涵",
              "value": "216"
            },
            {
              "title": "情深叉喔",
              "value": "217"
            },
            {
              "title": "小痛仰",
              "value": "262"
            },
            {
              "title": "雪莉sherry",
              "value": "263"
            },
            {
              "title": "桥本玲奈",
              "value": "264"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch7",
      "title": "频道 · 网黄",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "7"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "柚子猫Yuzukitty—甜蜜心动的二次元女友",
              "value": "42"
            },
            {
              "title": "御梦子—绝色性感的榨精机器",
              "value": "45"
            },
            {
              "title": "二代cc",
              "value": "48"
            },
            {
              "title": "小桃酱—纯欲少女性解放",
              "value": "54"
            },
            {
              "title": "甜心宝贝",
              "value": "57"
            },
            {
              "title": "斯文禽兽",
              "value": "59"
            },
            {
              "title": "国产D先生",
              "value": "62"
            },
            {
              "title": "玩偶姐姐—口罩&眼神的“纯欲”鼻祖",
              "value": "87"
            },
            {
              "title": "下面有根棒棒糖—你一顶我就叫～",
              "value": "88"
            },
            {
              "title": "Apple—淫骚丝袜美少妇",
              "value": "89"
            },
            {
              "title": "Yua—小日子的“挖矿”能手",
              "value": "90"
            },
            {
              "title": "刘玥—臣服在洋屌之下的清华留子",
              "value": "91"
            },
            {
              "title": "日系少女地雷",
              "value": "92"
            },
            {
              "title": "绿帽人妻EXHIB MASTER",
              "value": "93"
            },
            {
              "title": "泰国网黄Obokozu",
              "value": "94"
            },
            {
              "title": "京圈嫩模瑶瑶",
              "value": "95"
            },
            {
              "title": "台湾粉红兔",
              "value": "96"
            },
            {
              "title": "谭晓彤—韵味十足的吊钟乳御姐",
              "value": "97"
            },
            {
              "title": "Miss A",
              "value": "98"
            },
            {
              "title": "Bigfan13yo—最爱老汉推车直顶花心",
              "value": "99"
            },
            {
              "title": "韩国反差母狗-레아커플",
              "value": "100"
            },
            {
              "title": "辛尤里—湾湾爆炸巨乳福利姬",
              "value": "101"
            },
            {
              "title": "爱丝袜的Vivian姐",
              "value": "103"
            },
            {
              "title": "CD大小姐",
              "value": "104"
            },
            {
              "title": "老虎菜",
              "value": "105"
            },
            {
              "title": "Miuzxc—越南阿黑颜兼喷水机",
              "value": "247"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch8",
      "title": "频道 · 福利姬",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "8"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "米娜学姐",
              "value": "108"
            },
            {
              "title": "安安老师",
              "value": "109"
            },
            {
              "title": "酥酥",
              "value": "110"
            },
            {
              "title": "极品萝莉-喵wink",
              "value": "111"
            },
            {
              "title": "花菜",
              "value": "112"
            },
            {
              "title": "骚萝baby",
              "value": "113"
            },
            {
              "title": "小晚酱",
              "value": "114"
            },
            {
              "title": "耀灵",
              "value": "115"
            },
            {
              "title": "白桃少女",
              "value": "116"
            },
            {
              "title": "洛丽塔少女-可爱兔",
              "value": "117"
            },
            {
              "title": "芋圆",
              "value": "119"
            },
            {
              "title": "抖阴裸舞-小简",
              "value": "122"
            },
            {
              "title": "软妹",
              "value": "123"
            },
            {
              "title": "小爱神",
              "value": "125"
            },
            {
              "title": "桃谷谷",
              "value": "127"
            },
            {
              "title": "菜菜最花",
              "value": "219"
            },
            {
              "title": "工藤静香",
              "value": "220"
            },
            {
              "title": "蜡笔甜心",
              "value": "221"
            },
            {
              "title": "小奈",
              "value": "222"
            },
            {
              "title": "黑猫露娜酱",
              "value": "223"
            },
            {
              "title": "酒酱",
              "value": "224"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch20",
      "title": "频道 · 典藏",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "20"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "轻口调教",
              "value": "76"
            },
            {
              "title": "自慰喷水",
              "value": "87"
            },
            {
              "title": "巨乳萝莉",
              "value": "90"
            },
            {
              "title": "约炮嫖娼",
              "value": "92"
            },
            {
              "title": "全家乱伦",
              "value": "104"
            },
            {
              "title": "清纯学妹",
              "value": "113"
            },
            {
              "title": "强奸迷奸",
              "value": "155"
            },
            {
              "title": "国产自拍",
              "value": "240"
            },
            {
              "title": "偷拍实录",
              "value": "275"
            },
            {
              "title": "多人群P",
              "value": "342"
            },
            {
              "title": "勾引搭讪",
              "value": "343"
            },
            {
              "title": "反差母狗",
              "value": "372"
            },
            {
              "title": "女同百合",
              "value": "452"
            },
            {
              "title": "黑料泄密",
              "value": "548"
            },
            {
              "title": "车震野战",
              "value": "577"
            },
            {
              "title": "绿帽淫妻",
              "value": "694"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch9",
      "title": "频道 · AV",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "9"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "枫可怜",
              "value": "130"
            },
            {
              "title": "桃乃木香奈",
              "value": "131"
            },
            {
              "title": "河北彩花",
              "value": "132"
            },
            {
              "title": "森泽佳奈",
              "value": "133"
            },
            {
              "title": "三上悠亚",
              "value": "134"
            },
            {
              "title": "七泽美亚",
              "value": "136"
            },
            {
              "title": "桥本有菜",
              "value": "137"
            },
            {
              "title": "韩国三级",
              "value": "139"
            },
            {
              "title": "岛国文化",
              "value": "140"
            },
            {
              "title": "逢泽美优",
              "value": "197"
            },
            {
              "title": "松本一香",
              "value": "200"
            },
            {
              "title": "濑户环奈",
              "value": "212"
            },
            {
              "title": "美园和花",
              "value": "213"
            },
            {
              "title": "北冈果林",
              "value": "214"
            },
            {
              "title": "波多野结衣",
              "value": "215"
            },
            {
              "title": "天马唯",
              "value": "218"
            },
            {
              "title": "木下日葵",
              "value": "226"
            },
            {
              "title": "沙月惠奈",
              "value": "227"
            },
            {
              "title": "弥生美月",
              "value": "228"
            },
            {
              "title": "乙爱丽丝",
              "value": "229"
            },
            {
              "title": "柏木小夏",
              "value": "230"
            },
            {
              "title": "彩月七绪",
              "value": "231"
            },
            {
              "title": "森日向子",
              "value": "232"
            },
            {
              "title": "花守夏步",
              "value": "233"
            },
            {
              "title": "北野未奈",
              "value": "234"
            },
            {
              "title": "宍户里帆",
              "value": "235"
            },
            {
              "title": "椿莉香",
              "value": "236"
            },
            {
              "title": "月野香澄",
              "value": "237"
            },
            {
              "title": "博多彩葉",
              "value": "248"
            },
            {
              "title": "蜜木叶",
              "value": "249"
            },
            {
              "title": "青坂葵",
              "value": "250"
            },
            {
              "title": "筱崎沙帆",
              "value": "251"
            },
            {
              "title": "園梨音",
              "value": "252"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "ch21",
      "title": "频道 · 国产",
      "type": "media_list",
      "functionName": "loadBlocks",
      "cacheDuration": 0,
      "params": [
        {
          "name": "channel",
          "type": "constant",
          "defaultValue": "21"
        },
        {
          "name": "order",
          "type": "enum",
          "label": "排序",
          "defaultValue": "new",
          "enumOptions": [
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多观看",
              "value": "click"
            },
            {
              "title": "最多收藏",
              "value": "favorite"
            }
          ]
        },
        {
          "name": "section",
          "type": "enum",
          "label": "板块",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部板块",
              "value": ""
            },
            {
              "title": "轻口调教",
              "value": "76"
            },
            {
              "title": "自慰喷水",
              "value": "87"
            },
            {
              "title": "巨乳萝莉",
              "value": "90"
            },
            {
              "title": "约炮嫖娼",
              "value": "92"
            },
            {
              "title": "全家乱伦",
              "value": "104"
            },
            {
              "title": "清纯学妹",
              "value": "113"
            },
            {
              "title": "强奸迷奸",
              "value": "155"
            },
            {
              "title": "国产自拍",
              "value": "240"
            },
            {
              "title": "偷拍实录",
              "value": "275"
            },
            {
              "title": "多人群P",
              "value": "342"
            },
            {
              "title": "勾引搭讪",
              "value": "343"
            },
            {
              "title": "反差母狗",
              "value": "372"
            },
            {
              "title": "女同百合",
              "value": "452"
            },
            {
              "title": "黑料泄密",
              "value": "548"
            },
            {
              "title": "车震野战",
              "value": "577"
            },
            {
              "title": "绿帽淫妻",
              "value": "694"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "tag",
      "title": "标签筛选",
      "type": "media_list",
      "functionName": "loadTag",
      "cacheDuration": 0,
      "params": [
        {
          "name": "tag",
          "type": "enum",
          "label": "标签",
          "defaultValue": "",
          "enumOptions": [
            {
              "title": "全部标签",
              "value": ""
            },
            {
              "title": "后入",
              "value": "66"
            },
            {
              "title": "素人",
              "value": "68"
            },
            {
              "title": "无码",
              "value": "70"
            },
            {
              "title": "国语",
              "value": "71"
            },
            {
              "title": "口交",
              "value": "72"
            },
            {
              "title": "车震",
              "value": "75"
            },
            {
              "title": "调教",
              "value": "76"
            },
            {
              "title": "痴女",
              "value": "77"
            },
            {
              "title": "69式",
              "value": "78"
            },
            {
              "title": "3p",
              "value": "80"
            },
            {
              "title": "cosplay1",
              "value": "81"
            },
            {
              "title": "丝袜",
              "value": "83"
            },
            {
              "title": "制服",
              "value": "84"
            },
            {
              "title": "女同",
              "value": "85"
            },
            {
              "title": "自慰",
              "value": "87"
            },
            {
              "title": "空姐",
              "value": "88"
            },
            {
              "title": "白虎",
              "value": "89"
            },
            {
              "title": "萝莉",
              "value": "90"
            },
            {
              "title": "口爆",
              "value": "91"
            },
            {
              "title": "约炮",
              "value": "92"
            },
            {
              "title": "学妹",
              "value": "94"
            },
            {
              "title": "侦察官",
              "value": "98"
            },
            {
              "title": "捆绑",
              "value": "99"
            },
            {
              "title": "中文字幕",
              "value": "101"
            },
            {
              "title": "人妻",
              "value": "102"
            },
            {
              "title": "舔鲍",
              "value": "103"
            },
            {
              "title": " 乱伦",
              "value": "104"
            },
            {
              "title": "御姐",
              "value": "105"
            },
            {
              "title": "巨乳",
              "value": "107"
            },
            {
              "title": "私房",
              "value": "109"
            },
            {
              "title": "91系列 ",
              "value": "111"
            },
            {
              "title": "外围",
              "value": "112"
            },
            {
              "title": "学生",
              "value": "113"
            },
            {
              "title": "野战",
              "value": "114"
            },
            {
              "title": "性感教师",
              "value": "116"
            },
            {
              "title": "毒龙",
              "value": "118"
            },
            {
              "title": "主播",
              "value": "121"
            },
            {
              "title": "韩国",
              "value": "122"
            },
            {
              "title": "颜射",
              "value": "125"
            },
            {
              "title": "露出",
              "value": "126"
            },
            {
              "title": "肛交",
              "value": "127"
            },
            {
              "title": "情趣",
              "value": "129"
            },
            {
              "title": "喷水",
              "value": "130"
            },
            {
              "title": "强奸",
              "value": "133"
            },
            {
              "title": "轮奸",
              "value": "134"
            },
            {
              "title": "ol",
              "value": "135"
            },
            {
              "title": "列车",
              "value": "136"
            },
            {
              "title": "泳装",
              "value": "141"
            },
            {
              "title": "女优",
              "value": "142"
            },
            {
              "title": "美臀",
              "value": "145"
            },
            {
              "title": "护士",
              "value": "148"
            },
            {
              "title": "迷奸",
              "value": "155"
            },
            {
              "title": "绿奴",
              "value": "157"
            },
            {
              "title": "模特",
              "value": "169"
            },
            {
              "title": "福利姬",
              "value": "170"
            },
            {
              "title": "jk",
              "value": "212"
            },
            {
              "title": "网黄明星",
              "value": "236"
            },
            {
              "title": "原创",
              "value": "237"
            },
            {
              "title": "自拍",
              "value": "240"
            },
            {
              "title": "抖音",
              "value": "245"
            },
            {
              "title": "网红",
              "value": "250"
            },
            {
              "title": "网黄",
              "value": "269"
            },
            {
              "title": "探花",
              "value": "272"
            },
            {
              "title": "偷拍",
              "value": "275"
            },
            {
              "title": "自制",
              "value": "287"
            },
            {
              "title": "原创up",
              "value": "305"
            },
            {
              "title": "交合",
              "value": "310"
            },
            {
              "title": "乳交",
              "value": "311"
            },
            {
              "title": "足交",
              "value": "312"
            },
            {
              "title": "内射",
              "value": "313"
            },
            {
              "title": "中出",
              "value": "314"
            },
            {
              "title": "深喉",
              "value": "316"
            },
            {
              "title": "骑乘",
              "value": "319"
            },
            {
              "title": "黑丝",
              "value": "323"
            },
            {
              "title": "老师",
              "value": "324"
            },
            {
              "title": "国产",
              "value": "325"
            },
            {
              "title": "白丝",
              "value": "326"
            },
            {
              "title": "姐姐",
              "value": "327"
            },
            {
              "title": "妈妈",
              "value": "329"
            },
            {
              "title": "剧情",
              "value": "330"
            },
            {
              "title": "按摩",
              "value": "331"
            },
            {
              "title": "妹妹",
              "value": "332"
            },
            {
              "title": "少妇",
              "value": "333"
            },
            {
              "title": "sm",
              "value": "334"
            },
            {
              "title": "女仆",
              "value": "335"
            },
            {
              "title": "偷情",
              "value": "336"
            },
            {
              "title": "户外",
              "value": "337"
            },
            {
              "title": "高潮",
              "value": "338"
            },
            {
              "title": "极品",
              "value": "341"
            },
            {
              "title": "群p",
              "value": "342"
            },
            {
              "title": "勾引",
              "value": "343"
            },
            {
              "title": "女神",
              "value": "345"
            },
            {
              "title": "少女",
              "value": "346"
            },
            {
              "title": "清纯",
              "value": "348"
            },
            {
              "title": "白浆",
              "value": "350"
            },
            {
              "title": "潮喷",
              "value": "352"
            },
            {
              "title": "闺蜜",
              "value": "353"
            },
            {
              "title": "诱惑",
              "value": "354"
            },
            {
              "title": "美女",
              "value": "355"
            },
            {
              "title": "校服",
              "value": "371"
            },
            {
              "title": "母狗",
              "value": "372"
            },
            {
              "title": "厕所",
              "value": "374"
            },
            {
              "title": "古装",
              "value": "376"
            },
            {
              "title": "跳舞",
              "value": "378"
            },
            {
              "title": "贫乳",
              "value": "380"
            },
            {
              "title": "酒店",
              "value": "381"
            },
            {
              "title": "野外",
              "value": "382"
            },
            {
              "title": "熟女",
              "value": "383"
            },
            {
              "title": "糖心企划",
              "value": "385"
            },
            {
              "title": "爆款",
              "value": "398"
            },
            {
              "title": "吞精",
              "value": "404"
            },
            {
              "title": "糖心vlog",
              "value": "406"
            },
            {
              "title": "高清无码",
              "value": "407"
            },
            {
              "title": "认证大神",
              "value": "415"
            },
            {
              "title": "挑战",
              "value": "419"
            },
            {
              "title": "波多野结衣",
              "value": "432"
            },
            {
              "title": "办公室",
              "value": "437"
            },
            {
              "title": "美少女",
              "value": "439"
            },
            {
              "title": "双飞",
              "value": "440"
            },
            {
              "title": "双马尾",
              "value": "442"
            },
            {
              "title": "反差",
              "value": "443"
            },
            {
              "title": "道具",
              "value": "444"
            },
            {
              "title": "多人",
              "value": "446"
            },
            {
              "title": "美足",
              "value": "447"
            },
            {
              "title": "秘书",
              "value": "451"
            },
            {
              "title": "百合",
              "value": "452"
            },
            {
              "title": "潮吹",
              "value": "455"
            },
            {
              "title": "舞蹈",
              "value": "456"
            },
            {
              "title": "淫语",
              "value": "459"
            },
            {
              "title": "巨尻",
              "value": "461"
            },
            {
              "title": "无套",
              "value": "464"
            },
            {
              "title": "美腿",
              "value": "465"
            },
            {
              "title": "爆操",
              "value": "467"
            },
            {
              "title": "美乳",
              "value": "469"
            },
            {
              "title": "射精",
              "value": "473"
            },
            {
              "title": "娇喘",
              "value": "475"
            },
            {
              "title": "呻吟",
              "value": "476"
            },
            {
              "title": "情侣",
              "value": "487"
            },
            {
              "title": "长腿",
              "value": "492"
            },
            {
              "title": "高跟",
              "value": "493"
            },
            {
              "title": "乱伦",
              "value": "515"
            },
            {
              "title": "JK",
              "value": "532"
            },
            {
              "title": "反差婊",
              "value": "546"
            },
            {
              "title": "厕所偷拍",
              "value": "547"
            },
            {
              "title": "黑料泄密",
              "value": "548"
            },
            {
              "title": "黑丝美腿",
              "value": "550"
            },
            {
              "title": "SM",
              "value": "556"
            },
            {
              "title": "破处",
              "value": "557"
            },
            {
              "title": "多人运动",
              "value": "561"
            },
            {
              "title": "性感内衣",
              "value": "571"
            },
            {
              "title": "眼镜",
              "value": "572"
            },
            {
              "title": "3P",
              "value": "581"
            },
            {
              "title": "潮吹放尿",
              "value": "582"
            },
            {
              "title": "群P激战",
              "value": "603"
            },
            {
              "title": "OL",
              "value": "604"
            },
            {
              "title": "兄妹乱伦",
              "value": "619"
            },
            {
              "title": "滴蜡",
              "value": "624"
            },
            {
              "title": "粉嫩",
              "value": "636"
            },
            {
              "title": "按摩技师",
              "value": "660"
            },
            {
              "title": "上位骑乘",
              "value": "661"
            },
            {
              "title": "舌吻",
              "value": "664"
            },
            {
              "title": "打飞机",
              "value": "667"
            },
            {
              "title": "调教凌辱",
              "value": "673"
            },
            {
              "title": "寝取NTR",
              "value": "679"
            },
            {
              "title": "中出内射",
              "value": "682"
            },
            {
              "title": "手指插入",
              "value": "683"
            },
            {
              "title": "泡泡浴",
              "value": "685"
            },
            {
              "title": "辣妹",
              "value": "693"
            },
            {
              "title": "绿帽",
              "value": "694"
            },
            {
              "title": "抖音风",
              "value": "695"
            },
            {
              "title": "纹身",
              "value": "719"
            },
            {
              "title": "女友",
              "value": "721"
            },
            {
              "title": "比基尼",
              "value": "746"
            },
            {
              "title": "后宫",
              "value": "786"
            },
            {
              "title": "大屌",
              "value": "1011"
            },
            {
              "title": "热门大瓜",
              "value": "1064"
            },
            {
              "title": "网红黑料",
              "value": "1065"
            },
            {
              "title": "伦理道德",
              "value": "1068"
            },
            {
              "title": "真实裸聊",
              "value": "1069"
            },
            {
              "title": "自慰喷水",
              "value": "1085"
            },
            {
              "title": "风俗女郎",
              "value": "1128"
            },
            {
              "title": "合集",
              "value": "1130"
            },
            {
              "title": "药物",
              "value": "1131"
            },
            {
              "title": "赛车女郎",
              "value": "1132"
            },
            {
              "title": "姐姐系",
              "value": "1135"
            },
            {
              "title": "拘束",
              "value": "1138"
            },
            {
              "title": "羞耻",
              "value": "1146"
            },
            {
              "title": "便利店",
              "value": "1148"
            },
            {
              "title": "兔女郎",
              "value": "1151"
            },
            {
              "title": "运动服",
              "value": "1206"
            },
            {
              "title": "日本",
              "value": "1251"
            },
            {
              "title": "羞辱",
              "value": "1282"
            },
            {
              "title": "近亲相奸",
              "value": "1351"
            },
            {
              "title": "免费",
              "value": "1697"
            },
            {
              "title": "第一视角",
              "value": "1741"
            },
            {
              "title": "父女乱伦",
              "value": "1750"
            },
            {
              "title": "逢泽美优",
              "value": "1779"
            },
            {
              "title": "河北彩花",
              "value": "1780"
            },
            {
              "title": "松本一香",
              "value": "1781"
            },
            {
              "title": "美园和花",
              "value": "1782"
            },
            {
              "title": "北冈果林",
              "value": "1783"
            },
            {
              "title": "天马唯",
              "value": "1784"
            },
            {
              "title": "木下日葵",
              "value": "1785"
            },
            {
              "title": "弥生美月",
              "value": "1787"
            },
            {
              "title": "乙爱丽丝",
              "value": "1788"
            },
            {
              "title": "柏木小夏",
              "value": "1789"
            },
            {
              "title": "森日向子",
              "value": "1791"
            },
            {
              "title": "椿莉香",
              "value": "1795"
            },
            {
              "title": "園梨音",
              "value": "1802"
            },
            {
              "title": "人妻偷情",
              "value": "1831"
            },
            {
              "title": "手交",
              "value": "1837"
            },
            {
              "title": "人妻熟女",
              "value": "1865"
            },
            {
              "title": "嫂子乱伦",
              "value": "2128"
            },
            {
              "title": "内射中出",
              "value": "2667"
            },
            {
              "title": "女仆装",
              "value": "2682"
            },
            {
              "title": "粉穴",
              "value": "2696"
            },
            {
              "title": "趣味挑战",
              "value": "2727"
            }
          ]
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    },
    {
      "id": "search",
      "title": "搜索",
      "type": "media_list",
      "functionName": "search",
      "cacheDuration": 0,
      "params": [
        {
          "name": "keyword",
          "type": "string",
          "label": "关键词",
          "defaultValue": ""
        },
        {
          "name": "page",
          "type": "page"
        }
      ]
    }
  ]
};

// ===== 频道 / 筛选 baseline（与 Rex 版一致）=====
var TX_CHANNELS = [
  { value: "1", title: "频道 · 精选" },
  { value: "2", title: "频道 · 最新" },
  { value: "4", title: "频道 · 原创" },
  { value: "7", title: "频道 · 网黄" },
  { value: "8", title: "频道 · 福利姬" },
  { value: "20", title: "频道 · 典藏" },
  { value: "9", title: "频道 · AV" },
  { value: "21", title: "频道 · 国产" }
];
var TX_CHANNEL_FILTER = {
  "1": {"tag_id": "1771", "canvas": "long", "position": "normal"},
  "2": {},
  "4": {"cat_id": "138,139,141", "tag_id": "272", "canvas": "long", "position": "normal"},
  "7": {"tag_id": "415", "position": "normal"},
  "8": {"cat_id": "118", "position": "normal"},
  "20": {"cat_id": "56", "position": "normal"},
  "9": {"tag_id": "1711", "position": "normal"},
  "21": {"cat_id": "138,139,141,163", "canvas": "long", "position": "normal"}
};
var TX_V3_FILTER = {
  "20": { canvas: "long", tag_id: "1707,1722,1770", ad_code: "app_data_list", position: "normal" },
  "21": { canvas: "long", cat_id: "56,160",
    tag_id: "75,76,85,87,104,107,113,133,155,177,240,272,275,337,342,343,372,421,452,546,548,577,603,694,1065",
    ad_code: "app_data_list", position: "normal" }
};
var TX_V3_ORDER = { "new": "new", "hot": "hot", "click": "click", "favorite": "favorite_rate" };

// ===== 纯 JS 加密/压缩工具（沙箱无 Node 运行时 / WebCrypto）=====
const SBOX=[
  99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,
  202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,
  183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,
  4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,
  9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,
  83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,
  208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,
  81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,
  205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,
  96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,
  224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,
  231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,
  186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,
  112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,
  225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,
  140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22
];
const INVBOX=[
  82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,
  124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,
  84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,
  8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,
  114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,
  108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,
  144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,
  208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,
  58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,
  150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,
  71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,
  252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,
  31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,
  96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,
  160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,
  23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125
];
function utf8(str){
  const out=[];
  for(let i=0;i<str.length;i++){
    const c=str.charCodeAt(i);
    if(c<0x80)out.push(c);
    else if(c<0x800){out.push(0xc0|(c>>6),0x80|(c&63));}
    else if(c>=0xd800&&c<=0xdbff&&i+1<str.length){
      const c2=str.charCodeAt(++i);
      const cp=0x10000+((c-0xd800)<<10)+(c2-0xdc00);
      out.push(0xf0|(cp>>18),0x80|((cp>>12)&63),0x80|((cp>>6)&63),0x80|(cp&63));
    }else out.push(0xe0|(c>>12),0x80|((c>>6)&63),0x80|(c&63));
  }
  return new Uint8Array(out);
}
function fromUTF8(bytes){
  let s='';
  for(let i=0;i<bytes.length;){
    const b=bytes[i++];
    if(b<0x80){s+=String.fromCharCode(b);}
    else if(b<0xe0){s+=String.fromCharCode(((b&31)<<6)|(bytes[i++]&63));}
    else if(b<0xf0){s+=String.fromCharCode(((b&15)<<12)|((bytes[i++]&63)<<6)|(bytes[i++]&63));}
    else{const cp=((b&7)<<18)|((bytes[i++]&63)<<12)|((bytes[i++]&63)<<6)|(bytes[i++]&63);const v=cp-0x10000;s+=String.fromCharCode(0xd800|(v>>10),0xdc00|(v&1023));}
  }
  return s;
}
function b64encode(bytes){
  const T='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';let s='';
  for(let i=0;i<bytes.length;i+=3){
    const a=bytes[i],b=i+1<bytes.length?bytes[i+1]:0,c=i+2<bytes.length?bytes[i+2]:0,n=(a<<16)|(b<<8)|c;
    s+=T[(n>>18)&63]+T[(n>>12)&63]+(i+1<bytes.length?T[(n>>6)&63]:'=')+(i+2<bytes.length?T[n&63]:'=');
  }
  return s;
}
function b64decode(str){
  const T='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';const out=[];
  for(let i=0;i<str.length;i+=4){
    let n=0;
    for(let j=0;j<4;j++){const ch=str[i+j];n=(n<<6)|(ch&&ch!=='='?T.indexOf(ch):0);}
    out.push((n>>16)&255);if(str[i+2]!=='=')out.push((n>>8)&255);if(str[i+3]!=='=')out.push(n&255);
  }
  return new Uint8Array(out);
}
function md5(bytes){
  const S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
    5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
    4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
    6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K=[];for(let i=0;i<64;i++)K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296);
  const len=bytes.length,bitLen=len*8;
  const msg=new Uint8Array((((len+8)>>6)+1)*64);msg.set(bytes);msg[len]=0x80;
  const dv=new DataView(msg.buffer);
  dv.setUint32(msg.length-8,bitLen>>>0,true);dv.setUint32(msg.length-4,Math.floor(bitLen/4294967296),true);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  for(let off=0;off<msg.length;off+=64){
    const M=new Uint32Array(16);for(let i=0;i<16;i++)M[i]=dv.getUint32(off+i*4,true);
    let A=a0,B=b0,C=c0,D=d0;
    for(let i=0;i<64;i++){
      let F,g;
      if(i<16){F=(B&C)|(~B&D);g=i;}
      else if(i<32){F=(D&B)|(~D&C);g=(5*i+1)%16;}
      else if(i<48){F=B^C^D;g=(3*i+5)%16;}
      else{F=C^(B|~D);g=(7*i)%16;}
      const t=(A+F+K[i]+M[g])>>>0;
      A=D;D=C;C=B;B=(B+(((t<<S[i])|(t>>>(32-S[i])))>>>0))>>>0;
    }
    a0=(a0+A)>>>0;b0=(b0+B)>>>0;c0=(c0+C)>>>0;d0=(d0+D)>>>0;
  }
  const out=new Uint8Array(16),o=new DataView(out.buffer);
  o.setUint32(0,a0,true);o.setUint32(4,b0,true);o.setUint32(8,c0,true);o.setUint32(12,d0,true);
  return out;
}
function hex(bytes){let s='';for(let i=0;i<bytes.length;i++)s+=('0'+bytes[i].toString(16)).slice(-2);return s;}
const SHAK=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
const rotr=(x,n)=>((x>>>n)|(x<<(32-n)))>>>0;
function sha256(bytes){
  const bitLen=bytes.length*8;
  const msg=new Uint8Array((((bytes.length+8)>>6)+1)*64);msg.set(bytes);msg[bytes.length]=0x80;
  const dv=new DataView(msg.buffer);
  dv.setUint32(msg.length-8,Math.floor(bitLen/4294967296),false);dv.setUint32(msg.length-4,bitLen>>>0,false);
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const w=new Uint32Array(64);
  for(let off=0;off<msg.length;off+=64){
    for(let i=0;i<16;i++)w[i]=dv.getUint32(off+i*4,false);
    for(let i=16;i<64;i++){
      const s0=rotr(w[i-15],7)^rotr(w[i-15],18)^(w[i-15]>>>3);
      const s1=rotr(w[i-2],17)^rotr(w[i-2],19)^(w[i-2]>>>10);
      w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){
      const S1=rotr(e,6)^rotr(e,11)^rotr(e,25);
      const ch=(e&f)^(~e&g);
      const t1=(h+S1+ch+SHAK[i]+w[i])>>>0;
      const S0=rotr(a,2)^rotr(a,13)^rotr(a,22);
      const maj=(a&b)^(a&c)^(b&c);
      const t2=(S0+maj)>>>0;
      h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
    }
    H=[(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
  }
  const out=new Uint8Array(32),o=new DataView(out.buffer);
  for(let i=0;i<8;i++)o.setUint32(i*4,H[i],false);
  return out;
}
function hmacSha256(key,msg){
  let k=new Uint8Array(64);
  if(key.length>64)key=sha256(key);
  k.set(key);
  const ipad=new Uint8Array(64),opad=new Uint8Array(64);
  for(let i=0;i<64;i++){ipad[i]=k[i]^0x36;opad[i]=k[i]^0x5c;}
  const inner=new Uint8Array(64+msg.length);inner.set(ipad);inner.set(msg,64);
  const ih=sha256(inner);
  const outer=new Uint8Array(96);outer.set(opad);outer.set(ih,64);
  return sha256(outer);
}
function gmul(a,b){let p=0;for(let i=0;i<8;i++){if(b&1)p^=a;const hi=a&0x80;a=(a<<1)&255;if(hi)a^=0x1b;b>>=1;}return p;}
function expandKey(key){
  const Nk=key.length/4,Nr=Nk+6,W=new Uint32Array(4*(Nr+1)),dv=new DataView(key.buffer,key.byteOffset,key.length);
  for(let i=0;i<Nk;i++)W[i]=dv.getUint32(i*4,false);
  let rcon=1;
  for(let i=Nk;i<4*(Nr+1);i++){
    let t=W[i-1];
    if(i%Nk===0){
      t=((t<<8)|(t>>>24))>>>0;
      const b=[(t>>>24)&255,(t>>>16)&255,(t>>>8)&255,t&255];
      t=((SBOX[b[0]]<<24)|(SBOX[b[1]]<<16)|(SBOX[b[2]]<<8)|SBOX[b[3]])>>>0;
      t^=(rcon<<24)>>>0;rcon=gmul(rcon,2);
    }else if(Nk>6&&i%Nk===4){
      const b=[(t>>>24)&255,(t>>>16)&255,(t>>>8)&255,t&255];
      t=((SBOX[b[0]]<<24)|(SBOX[b[1]]<<16)|(SBOX[b[2]]<<8)|SBOX[b[3]])>>>0;
    }
    W[i]=(W[i-Nk]^t)>>>0;
  }
  return {W,Nr};
}
function roundKey(W,r){return [W[4*r],W[4*r+1],W[4*r+2],W[4*r+3]];}
function addRoundKey(s,rk){for(let c=0;c<4;c++){s[4*c]^=(rk[c]>>>24)&255;s[4*c+1]^=(rk[c]>>>16)&255;s[4*c+2]^=(rk[c]>>>8)&255;s[4*c+3]^=rk[c]&255;}}
function mixColumns(s){
  for(let c=0;c<4;c++){
    const i=4*c,a=s[i],b=s[i+1],d=s[i+2],e=s[i+3];
    s[i]=gmul(a,2)^gmul(b,3)^d^e;s[i+1]=a^gmul(b,2)^gmul(d,3)^e;
    s[i+2]=a^b^gmul(d,2)^gmul(e,3);s[i+3]=gmul(a,3)^b^d^gmul(e,2);
  }
}
function invMixColumns(s){
  for(let c=0;c<4;c++){
    const i=4*c,a=s[i],b=s[i+1],d=s[i+2],e=s[i+3];
    s[i]=gmul(a,14)^gmul(b,11)^gmul(d,13)^gmul(e,9);
    s[i+1]=gmul(a,9)^gmul(b,14)^gmul(d,11)^gmul(e,13);
    s[i+2]=gmul(a,13)^gmul(b,9)^gmul(d,14)^gmul(e,11);
    s[i+3]=gmul(a,11)^gmul(b,13)^gmul(d,9)^gmul(e,14);
  }
}
function encryptBlock(block,ctx){
  const s=new Uint8Array(block);
  addRoundKey(s,roundKey(ctx.W,0));
  for(let r=1;r<ctx.Nr;r++){
    for(let i=0;i<16;i++)s[i]=SBOX[s[i]];
    for(let row=1;row<4;row++){
      const t=[s[row],s[4+row],s[8+row],s[12+row]];
      for(let c=0;c<4;c++)s[4*c+row]=t[(c+row)%4];
    }
    mixColumns(s);addRoundKey(s,roundKey(ctx.W,r));
  }
  for(let row=1;row<4;row++){
    const t=[s[row],s[4+row],s[8+row],s[12+row]];
    for(let c=0;c<4;c++)s[4*c+row]=t[(c+row)%4];
  }
  for(let i=0;i<16;i++)s[i]=SBOX[s[i]];
  addRoundKey(s,roundKey(ctx.W,ctx.Nr));
  return s;
}
function decryptBlock(block,ctx){
  const s=new Uint8Array(block);
  addRoundKey(s,roundKey(ctx.W,ctx.Nr));
  for(let r=ctx.Nr-1;r>=1;r--){
    for(let row=1;row<4;row++){
      const t=[s[row],s[4+row],s[8+row],s[12+row]];
      for(let c=0;c<4;c++)s[4*((c+row)%4)+row]=t[c];
    }
    for(let i=0;i<16;i++)s[i]=INVBOX[s[i]];
    addRoundKey(s,roundKey(ctx.W,r));invMixColumns(s);
  }
  for(let row=1;row<4;row++){
    const t=[s[row],s[4+row],s[8+row],s[12+row]];
    for(let c=0;c<4;c++)s[4*((c+row)%4)+row]=t[c];
  }
  for(let i=0;i<16;i++)s[i]=INVBOX[s[i]];
  addRoundKey(s,roundKey(ctx.W,0));
  return s;
}
function aesEncrypt(key,iv,data){
  const ctx=expandKey(key),pad=16-(data.length%16);
  const input=new Uint8Array(data.length+pad);input.set(data);for(let i=data.length;i<input.length;i++)input[i]=pad;
  const out=new Uint8Array(input.length),blk=new Uint8Array(16);
  for(let off=0;off<input.length;off+=16){
    for(let i=0;i<16;i++)blk[i]=input[off+i]^iv[i];
    const e=encryptBlock(blk,ctx);out.set(e,off);iv=e.slice();
  }
  return out;
}
function aesDecrypt(key,iv,data){
  const ctx=expandKey(key),out=new Uint8Array(data.length);
  for(let off=0;off<data.length;off+=16){
    const c=new Uint8Array(16);for(let i=0;i<16;i++)c[i]=data[off+i];
    const p=decryptBlock(c,ctx);
    for(let i=0;i<16;i++)out[off+i]=p[i]^iv[i];
    iv=c;
  }
  const pad=out[out.length-1];return out.subarray(0,out.length-(pad>0&&pad<=16?pad:0));
}
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
function crc32(bytes){let c=0xffffffff;for(let i=0;i<bytes.length;i++)c=CRC[(c^bytes[i])&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function gzipStore(bytes){
  const out=[0x1f,0x8b,0x08,0x00,0,0,0,0,0,0xff];
  for(let off=0;off<bytes.length;off+=65535){
    const end=Math.min(off+65535,bytes.length),n=end-off,last=end===bytes.length?1:0;
    out.push(last,n&255,(n>>8)&255,(~n)&255,((~n)>>8)&255);
    for(let i=off;i<end;i++)out.push(bytes[i]);
  }
  if(!bytes.length)out.push(1,0,0,255,255);
  const c=crc32(bytes);
  out.push(c&255,(c>>8)&255,(c>>16)&255,(c>>>24)&255,bytes.length&255,(bytes.length>>8)&255,(bytes.length>>16)&255,(bytes.length>>>24)&255);
  return new Uint8Array(out);
}
const LBASE=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
const LEXT=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
const DBASE=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
const DEXT=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
function buildHuff(lens){
  const max=Math.max.apply(null,lens),count=new Array(max+1).fill(0);
  for(const l of lens)if(l>0)count[l]++;
  count[0]=0;
  const next=new Array(max+1).fill(0);let code=0;
  for(let l=1;l<=max;l++){code=(code+count[l-1])<<1;next[l]=code;}
  const syms=[];for(let l=0;l<=max;l++)syms[l]=new Array(count[l]);
  const off=next.slice();
  for(let s=0;s<lens.length;s++){const l=lens[s];if(l>0)syms[l][off[l]++]=s;}
  return {max,count,next,syms};
}
function inflateRaw(src,start){
  let pos=start*8;
  function bits(n){let v=0;for(let i=0;i<n;i++){v|=((src[pos>>3]>>(pos&7))&1)<<i;pos++;}return v;}
  function align(){pos=(pos+7)&~7;}
  function decode(h){
    let code=0;
    for(let l=1;l<=h.max;l++){
      code=(code<<1)|bits(1);
      const k=code-h.next[l];
      if(k>=0&&k<h.count[l])return h.syms[l][code];
    }
    throw new Error('invalid huffman');
  }
  const out=[];
  while(true){
    const final=bits(1),type=bits(2);
    if(type===0){
      align();const n=bits(16),nn=bits(16);if((n^0xffff)!==nn)throw new Error('bad stored');
      const p=pos>>3;for(let i=0;i<n;i++)out.push(src[p+i]);pos=(p+n)*8;
    }else if(type===1||type===2){
      let lit,dist;
      if(type===1){
        const ll=new Array(288).fill(0),dd=new Array(30).fill(0);
        for(let i=0;i<144;i++)ll[i]=8;for(let i=144;i<256;i++)ll[i]=9;
        for(let i=256;i<280;i++)ll[i]=7;for(let i=280;i<288;i++)ll[i]=8;
        for(let i=0;i<30;i++)dd[i]=5;
        lit=buildHuff(ll);dist=buildHuff(dd);
      }else{
        const hlit=bits(5)+257,hdist=bits(5)+1,hclen=bits(4)+4;
        const order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
        const cl=new Array(19).fill(0);
        for(let i=0;i<hclen;i++)cl[order[i]]=bits(3);
        const ch=buildHuff(cl),lens=[];
        while(lens.length<hlit+hdist){
          const s=decode(ch);
          if(s<16)lens.push(s);
          else if(s===16){const v=lens[lens.length-1],n=3+bits(2);for(let i=0;i<n;i++)lens.push(v);}
          else if(s===17){const n=3+bits(3);for(let i=0;i<n;i++)lens.push(0);}
          else{const n=11+bits(7);for(let i=0;i<n;i++)lens.push(0);}
        }
        lit=buildHuff(lens.slice(0,hlit));dist=buildHuff(lens.slice(hlit,hlit+hdist));
      }
      while(true){
        const s=decode(lit);
        if(s===256)break;
        if(s<256){out.push(s);continue;}
        const li=s-257;
        if(li<0||li>=LBASE.length)throw new Error('bad length');
        const len=LBASE[li]+bits(LEXT[li]);
        const ds=decode(dist);
        if(ds>=DBASE.length)throw new Error('bad distance');
        const d=DBASE[ds]+bits(DEXT[ds]);
        if(d>out.length)throw new Error('distance too far');
        for(let i=0;i<len;i++)out.push(out[out.length-d]);
      }
    }else throw new Error('bad block type');
    if(final)break;
  }
  return new Uint8Array(out);
}
function gunzip(src){
  if(src[0]!==0x1f||src[1]!==0x8b)throw new Error('not gzip');
  const flg=src[3];let i=10;
  if(flg&4){const n=src[i]|(src[i+1]<<8);i+=2+n;}
  if(flg&8){while(src[i])i++;i++;}
  if(flg&16){while(src[i])i++;i++;}
  if(flg&2)i+=2;
  return inflateRaw(src,i);
}

// ===== 连接配置：全部走现有糖心后台 =====
var TX_BASE = "https://txxkl7s60j.com";
var TX_UPSTREAM_HOST = "txxkl7s60j.com";
// 运行时拼接，避免明文整串被简单 grep；后台 allowlist 仍按该地址放行。
var TX_WORKER_BASE = "https://txscript." + "pages.dev/tx";
var TX_RELAY_BASE = "https://tx.siyouyun.eu.org";
var TX_APPKEY = "e0202eee7ef7807f";
var TX_SECRET = "2DCiXDoNmuQrJjxktdLPy5cXcVhoC5pw|";
var TX_STORE = "tx_vlog_capy_session_v1";
var TX_CACHE = "tx_vlog_capy_cache_v1";
var TX_CTX_KEY = "tx_vlog_capy_ctx_v1";

function capRespJson(r) {
  if (!r) return null;
  var d = r.data;
  if (d && typeof d === "object") return d;
  if (typeof d === "string") { try { return JSON.parse(d); } catch (e) { return null; } }
  return null;
}
function capSaveParams(params) {
  params = params || {};
  var ctx = capCtx();
  if (Object.prototype.hasOwnProperty.call(params, "token")) ctx.token = String(params.token || "");
  if (Object.prototype.hasOwnProperty.call(params, "play_domain")) ctx.play_domain = String(params.play_domain || "");
  if (Object.prototype.hasOwnProperty.call(params, "play_mode")) ctx.play_mode = String(params.play_mode || "phone");
  try { Widget.storage.set(TX_CTX_KEY, JSON.stringify(ctx)); } catch (e) {}
  return ctx;
}
function capCtx() {
  var ctx = { token: "", play_domain: "", play_mode: "phone" };
  try {
    var saved = JSON.parse(Widget.storage.get(TX_CTX_KEY) || "{}");
    if (saved && typeof saved === "object") {
      ctx.token = String(saved.token || "");
      ctx.play_domain = String(saved.play_domain || "");
      ctx.play_mode = String(saved.play_mode || "phone");
    }
  } catch (e) {}
  return ctx;
}

function txUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = Math.floor(Math.random() * 16);
    return (c === "x" ? r : (r & 3) | 8).toString(16);
  });
}
function txHexBytes(s) {
  var a = [];
  for (var i = 0; i + 1 < s.length; i += 2) a.push(parseInt(s.substr(i, 2), 16));
  return new Uint8Array(a);
}
function txKey(reqId) {
  return hmacSha256(utf8(TX_APPKEY), txHexBytes(reqId.replace(/-/g, "").toLowerCase()));
}
function txIV() {
  var a = new Uint8Array(16);
  for (var i = 0; i < 16; i++) a[i] = Math.floor(Math.random() * 256);
  return a;
}
function txState() {
  try { return JSON.parse(Widget.storage.get(TX_STORE) || "{}"); } catch (e) { return {}; }
}
function txSave(s) {
  try { Widget.storage.set(TX_STORE, JSON.stringify(s)); } catch (e) { console.log("保存会话失败", e); }
}
function txAbs(url, base) {
  base = base || TX_BASE;
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return base + (url.charAt(0) === "/" ? url : "/" + url);
}
function txPlayDomain(ctx) {
  var d = String((ctx && ctx.play_domain) || "").trim();
  if (!d) return TX_BASE;
  if (!/^https?:\/\//i.test(d)) d = "https://" + d;
  return d.replace(/\/+$/, "");
}
function txImg(url) {
  url = txAbs(url || "");
  if (!url || !TX_RELAY_BASE || url.indexOf(TX_RELAY_BASE) === 0) return url;
  return TX_RELAY_BASE + "/image?url=" + encodeURIComponent(url);
}
function txDuration(str) {
  if (!str) return undefined;
  var p = String(str).split(":").map(Number);
  if (p.some(isNaN)) return undefined;
  var n = 0;
  for (var i = 0; i < p.length; i++) n = n * 60 + p[i];
  return n;
}

// 所有 /txapi 都封装成 JSON 信封交给后台还原 raw body 并转发。
async function txRaw(path, data, token, st, viaWorker) {
  var reqId = txUUID();
  var time = String(Math.floor(Date.now() / 1000));
  var upstreamPath = "/txapi" + path;
  var hostPath = TX_UPSTREAM_HOST + upstreamPath;
  var sign = hex(md5(utf8(TX_SECRET + st.sessionId + "|" + reqId + "|" + time + "|" + hostPath))) + "-" + time;
  var plain = JSON.stringify({ token: token || "", deviceId: st.deviceId, data: data || {} });
  var gz = gzipStore(utf8(plain));
  var iv = txIV();
  var ct = aesEncrypt(txKey(reqId), iv, gz);
  var wire = new Uint8Array(iv.length + ct.length);
  wire.set(iv, 0); wire.set(ct, iv.length);
  var url = viaWorker && TX_WORKER_BASE
    ? TX_WORKER_BASE + "/" + TX_UPSTREAM_HOST + upstreamPath
    : TX_BASE + upstreamPath;
  var headers = {
    "accept": "*/*",
    "origin": "https://" + TX_UPSTREAM_HOST,
    "version": "4.80.1", "deviceType": "web", "time": time, "sign": sign,
    "requestId": reqId, "sessionId": st.sessionId,
    "deviceBrand": "", "deviceModel": "", "systemName": "", "systemVersion": "",
    "deviceFingerprint": st.fingerprint || "", "fpVersion": "3.0.0", "sdkVersion": "1.4.8",
    "Content-Type": "application/octet-stream"
  };
  var r = await Widget.http.request({
    url: TX_RELAY_BASE,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: JSON.stringify({ url: url, headers: headers, bodyBase64: b64encode(wire) }),
    timeout: 35
  });
  var reply = capRespJson(r);
  if (!reply || reply.ok !== true) throw new Error("中转代理失败：" + (reply && reply.error ? reply.error : "无响应"));
  var enc = b64decode(String(reply.data || ""));
  if (enc.length < 32) throw new Error("糖心接口返回数据过短");
  var dec = aesDecrypt(txKey(reqId), enc.subarray(0, 16), enc.subarray(16));
  return JSON.parse(fromUTF8(gunzip(dec)));
}
function txIsRateLimit(err) {
  var msg = err && err.message ? err.message : String(err || "");
  return /频繁|稍后再试|429|rate.?limit|too many|too frequent/i.test(msg);
}
async function txRawWithBodyFallback(path, data, token, st, viaWorker) {
  try {
    var r = await txRaw(path, data, token, st, viaWorker);
    if (r && r.status !== "y" && String(r.error || "").indexOf("安全性错误") >= 0) {
      throw new Error("糖心接口：" + r.error);
    }
    return r;
  } catch (e) {
    if (txIsRateLimit(e)) {
      var err = new Error("请求过于频繁，请稍后再试");
      err.rateLimited = true;
      throw err;
    }
    throw e;
  }
}
function txTokenWithUser(token, userId) {
  token = String(token || "");
  userId = String(userId || "");
  return token && userId ? token + "_" + userId : token;
}
async function txApi(path, data, params, playback) {
  params = params || capCtx();
  var st = txState();
  if (!st.sessionId) st.sessionId = txUUID().replace(/-/g, "");
  if (!st.deviceId) st.deviceId = txUUID();
  if (!st.fingerprint) st.fingerprint = txUUID().replace(/-/g, "") + txUUID().replace(/-/g, "").slice(0, 32);
  txSave(st);
  var fixed = params.token ? String(params.token) : "";
  var token = fixed || st.token || "";
  var plans = (playback && TX_WORKER_BASE) ? [true, false] : [false];
  var lastError = null;
  for (var attempt = 0; attempt < 2; attempt++) {
    var needLogin = false;
    for (var pi = 0; pi < plans.length; pi++) {
      var r = null;
      try { r = await txRawWithBodyFallback(path, data, token, st, plans[pi]); }
      catch (e) {
        if (e && e.rateLimited) throw e;
        lastError = new Error("糖心请求失败：" + (e && e.message ? e.message : String(e)));
        console.log((plans[pi] ? "Worker" : "直连") + "请求失败，继续尝试其它通路", lastError.message);
        continue;
      }
      if (r && r.status === "y") return r.data;
      lastError = new Error((r && r.error) ? ("糖心接口：" + r.error) : "糖心接口返回异常");
      if (!fixed && r && (r.errorCode === 2001 || r.errorCode === 2002)) {
        needLogin = true;
        break;
      }
    }
    if (attempt === 0 && needLogin && !fixed) {
      var loginData = {
        line_code: "", channel_code: "", share_code: "", clipboard_text: "",
        device_info: { browserName: "CapyPlayer", language: "zh-CN", userAgent: "CapyPlayer", platform: "web" }
      };
      var lr = null;
      try { lr = await txRawWithBodyFallback("/login/device", loginData, "", st, false); }
      catch (e) {
        if (e && e.rateLimited) throw e;
        throw new Error("游客登录失败：" + (e && e.message ? e.message : String(e)));
      }
      if (lr && lr.status === "y" && lr.data && lr.data.token) {
        st.token = txTokenWithUser(lr.data.token, lr.data.user_id);
        txSave(st);
        token = st.token;
        continue;
      }
    }
    break;
  }
  throw lastError || new Error("糖心接口返回异常");
}
function txCacheKey(path, data, params, playback) {
  return String((params && params.token) || "") + "|" + (playback ? "worker" : "direct") + "|" + path + "|" + JSON.stringify(data || {});
}
async function txCached(path, data, params, ttl, playback) {
  var cache = {};
  try { cache = JSON.parse(Widget.storage.get(TX_CACHE) || "{}") || {}; } catch (e) { cache = {}; }
  var key = txCacheKey(path, data, params, playback), now = Date.now(), hit = cache[key];
  if (hit && hit.t && now - hit.t < ttl && hit.v !== undefined) return hit.v;
  try {
    var v = await txApi(path, data, params || {}, playback);
    try {
      cache[key] = { t: now, v: v };
      var keys = Object.keys(cache);
      if (keys.length > 80) {
        keys.sort(function (a, b) { return (cache[a].t || 0) - (cache[b].t || 0); });
        for (var i = 0; i < keys.length - 60; i++) delete cache[keys[i]];
      }
      Widget.storage.set(TX_CACHE, JSON.stringify(cache));
    } catch (e) { console.log("缓存写入失败", e); }
    return v;
  } catch (e) {
    if (hit && hit.v !== undefined) {
      console.log("请求失败，使用缓存兜底展示（" + (e && e.message ? e.message : String(e)) + "）");
      return hit.v;
    }
    throw e;
  }
}

// ===== 条目映射：CapyPlayer 字段 =====
function txHasImg(m) {
  return !!(m && (m.img || m.cover || m.poster || m.backdrop));
}
function txItem(m, sectionName) {
  var id = String(m.id || "");
  var cast = [];
  var users = m.user_id || m.actors || [];
  for (var i = 0; i < users.length; i++) {
    var nm = String(users[i].nickname || users[i].username || "");
    if (!nm) continue;
    cast.push({ name: nm, character: "演员", profileUrl: txImg(users[i].headico || ""), order: i });
  }
  var tags = [];
  var ts = m.tags || [];
  for (var j = 0; j < ts.length; j++) {
    var tn = typeof ts[j] === "object" ? (ts[j].name || "") : String(ts[j]);
    if (tn) tags.push(String(tn));
  }
  var authorName = (m.user_id && m.user_id[0] && (m.user_id[0].nickname || m.user_id[0].username))
    || m.nickname || m.username || "";
  return {
    id: "tx:" + id,
    type: "link",
    mediaType: "movie",
    link: "tx:" + id,
    title: m.name || authorName || "未命名",
    description: m.description || "",
    posterUrl: txImg(m.img || ""),
    backdropUrl: txImg(m.img || ""),
    rating: m.score || m.rating || "",
    releaseDate: m.show_at || "",
    duration: txDuration(m.duration),
    tags: tags.slice(0, 20),
    credits: { directors: [], cast: cast },
    subtitle: sectionName || m.cat_name || authorName || ""
  };
}
function txUnique(items) {
  var seen = {}, out = [];
  for (var i = 0; i < items.length; i++) {
    if (!seen[items[i].id]) { seen[items[i].id] = 1; out.push(items[i]); }
  }
  return out;
}
function txHasTag(m, tagId) {
  var tags = m.tags || [];
  for (var i = 0; i < tags.length; i++) {
    var t = tags[i];
    if (t && typeof t === "object" && String(t.id) === tagId) return true;
    if (String(t) === tagId) return true;
  }
  return false;
}

// ===== 静态选项快照（写死，避免客户端 /options 2 秒 receive timeout）=====
var TX_CHANNELMAP_STATIC = {
  "1": "1",
  "3": "1",
  "4": "1",
  "5": "1",
  "6": "2",
  "8": "1",
  "9": "1",
  "12": "1",
  "19": "2",
  "21": "2",
  "22": "2",
  "23": "1",
  "37": "4",
  "38": "4",
  "39": "4",
  "40": "4",
  "41": "4",
  "42": "7",
  "43": "4",
  "44": "4",
  "45": "7",
  "46": "4",
  "47": "4",
  "48": "7",
  "50": "4",
  "51": "4",
  "52": "4",
  "53": "4",
  "54": "7",
  "55": "4",
  "57": "7",
  "58": "4",
  "59": "7",
  "60": "4",
  "61": "4",
  "62": "7",
  "65": "4",
  "87": "7",
  "88": "7",
  "89": "7",
  "90": "7",
  "91": "7",
  "92": "7",
  "93": "7",
  "94": "7",
  "95": "7",
  "96": "7",
  "97": "7",
  "98": "7",
  "99": "7",
  "100": "7",
  "101": "7",
  "103": "7",
  "104": "7",
  "105": "7",
  "108": "8",
  "109": "8",
  "110": "8",
  "111": "8",
  "112": "8",
  "113": "8",
  "114": "8",
  "115": "8",
  "116": "8",
  "117": "8",
  "119": "8",
  "122": "8",
  "123": "8",
  "125": "8",
  "127": "8",
  "130": "9",
  "131": "9",
  "132": "9",
  "133": "9",
  "134": "9",
  "136": "9",
  "137": "9",
  "139": "9",
  "140": "9",
  "184": "4",
  "185": "4",
  "186": "4",
  "187": "4",
  "188": "4",
  "189": "4",
  "190": "4",
  "191": "4",
  "192": "4",
  "193": "4",
  "194": "4",
  "195": "4",
  "196": "4",
  "197": "9",
  "198": "4",
  "199": "4",
  "200": "9",
  "201": "4",
  "202": "4",
  "203": "4",
  "204": "4",
  "205": "4",
  "206": "4",
  "207": "4",
  "208": "4",
  "209": "4",
  "210": "4",
  "211": "4",
  "212": "9",
  "213": "9",
  "214": "9",
  "215": "9",
  "216": "4",
  "217": "4",
  "218": "9",
  "219": "8",
  "220": "8",
  "221": "8",
  "222": "8",
  "223": "8",
  "224": "8",
  "226": "9",
  "227": "9",
  "228": "9",
  "229": "9",
  "230": "9",
  "231": "9",
  "232": "9",
  "233": "9",
  "234": "9",
  "235": "9",
  "236": "9",
  "237": "9",
  "238": "1",
  "240": "2",
  "241": "1",
  "244": "1",
  "245": "2",
  "247": "7",
  "248": "9",
  "249": "9",
  "250": "9",
  "251": "9",
  "252": "9",
  "253": "1",
  "254": "1",
  "255": "2",
  "256": "2",
  "257": "2",
  "258": "2",
  "259": "2",
  "260": "2",
  "262": "4",
  "263": "4",
  "264": "4"
};
var TX_BLOCKFILTERS_STATIC = {
  "1": {
    "tag_id": "1771",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "3": {
    "cat_id": "141",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "4": {
    "cat_id": "138,139,141",
    "tag_id": "272",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "5": {
    "tag_id": "1778",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "6": {
    "cat_id": "56",
    "tag_id": "443,546,372",
    "img_type": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "8": {
    "cat_id": "118",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "9": {
    "tag_id": "1711",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "12": {
    "tag_id": "385",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "19": {
    "cat_id": "128,130,131,136",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "21": {
    "cat_id": "138,139,141,163",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "22": {
    "canvas": "short",
    "cat_id": "150",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "23": {
    "home_ids": "16747156,29391535,33086089,71665275,79594229,84383834,84383846,84383853,87851346,89637184,90790596,92316800,92386924,93155492,95670507,95728968,98363720,100065881,100299935,101670610,102164698,103959821,104545659,105688374,105724110",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "37": {
    "home_id": "118591730",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "38": {
    "home_id": "89486120",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "39": {
    "home_id": "112165161",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "40": {
    "home_id": "30110215",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "41": {
    "home_id": "56127895",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "42": {
    "home_id": "3273096",
    "is_hot": "y",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical",
    "order": "hot"
  },
  "43": {
    "home_id": "67607319",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "44": {
    "home_id": "74068627",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "45": {
    "home_id": "57734092",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "46": {
    "home_id": "35081590",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "47": {
    "home_id": "77957477",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "48": {
    "home_id": "71318322",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "50": {
    "home_id": "26049856",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "51": {
    "home_id": "71718475",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "52": {
    "home_id": "33434805",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "53": {
    "home_id": "61169047",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "54": {
    "home_id": "15204059",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "55": {
    "home_id": "15115285",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "57": {
    "home_id": "11955851",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "58": {
    "home_id": "36455840",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "59": {
    "home_id": "15710991",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "60": {
    "home_id": "17128377",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "61": {
    "home_id": "21312311",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "62": {
    "home_id": "20739769",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "65": {
    "home_id": "118464056",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "87": {
    "home_id": "3417449",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "88": {
    "home_id": "2956064",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "89": {
    "home_id": "32907095",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "90": {
    "home_id": "30072054",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "91": {
    "home_id": "36",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "92": {
    "home_id": "5918559",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "93": {
    "home_id": "5043",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "94": {
    "home_id": "7745821",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "95": {
    "home_id": "3611588",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "96": {
    "home_id": "2956483",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "97": {
    "home_id": "6875103",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "98": {
    "home_id": "2372537",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "99": {
    "home_id": "22503067",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "100": {
    "home_id": "22491463",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "101": {
    "home_id": "20754200",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "103": {
    "home_id": "1301308",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "104": {
    "home_id": "37734977",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "105": {
    "home_id": "35404571",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "108": {
    "home_id": "30071772",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "109": {
    "home_id": "13957268",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "110": {
    "img_type": "long",
    "canvas": "long",
    "home_id": "40615480",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "111": {
    "home_id": "18717008",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "112": {
    "home_id": "72305084",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "113": {
    "img_type": "short",
    "home_id": "17848814",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "114": {
    "img_type": "long",
    "home_id": "57203765",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "115": {
    "home_id": "74697435",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "116": {
    "home_id": "8898095",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "117": {
    "home_id": "20065361",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "119": {
    "home_id": "30826198",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "122": {
    "home_id": "37665137",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "123": {
    "home_id": "31079082",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "125": {
    "home_id": "34253562",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "127": {
    "home_id": "19176870",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "130": {
    "home_id": "23012907",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "131": {
    "home_id": "58569292",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "132": {
    "home_id": "69420291",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "133": {
    "home_id": "63377135",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "134": {
    "home_id": "33",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "136": {
    "home_id": "39071788",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "137": {
    "home_id": "32",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "139": {
    "home_id": "31282916",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "140": {
    "home_ids": "20816635,73525,26697635,19957039,8033308,1447121,1447502,37,39,40,47",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "184": {
    "home_id": "112121134",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "185": {
    "home_id": "71665274",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "186": {
    "home_id": "105329144",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "187": {
    "home_ids": "56127895,30110215,67607319,71665274,89486120,89289346,118591730,114754343,112121134,110575077,112165161,96255325,108865204,102164698,100110725,100017564,111993087,100065899,101566823,112834400,68455750,111944071,102113334,97294288,110302715,110262529,110135115,88536648,100065881,105329144,74068627,35081590,77957477,71718475,33434805,61169047,15115285,106193887,26049856,36455840,17128377,21312311,74518052,83105665,127749971,140147675,140606247",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical",
    "order": "hot"
  },
  "188": {
    "home_id": "100065881",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "189": {
    "home_id": "96255325",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "190": {
    "home_id": "89289346",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "191": {
    "home_id": "88536648",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "192": {
    "home_id": "110135115",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "193": {
    "home_id": "110262529",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "194": {
    "home_id": "110302715",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "195": {
    "home_id": "97294288",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "196": {
    "home_id": "102113334",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "197": {
    "home_id": "140606252",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "198": {
    "home_id": "111944071",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "199": {
    "home_id": "68455750",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "200": {
    "home_id": "140606249",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "201": {
    "home_id": "100065899",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "202": {
    "home_id": "112834400",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "203": {
    "home_id": "101566823",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "204": {
    "home_id": "111993087",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "205": {
    "home_id": "100017564",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "206": {
    "home_id": "114754343",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "207": {
    "home_id": "106193887",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "208": {
    "home_id": "100110725",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "209": {
    "home_id": "110575077",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "210": {
    "home_id": "102164698",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "211": {
    "home_id": "108865204",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "212": {
    "home_id": "140606393",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "213": {
    "home_id": "140606254",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "214": {
    "home_id": "140606092",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "215": {
    "home_id": "37",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "216": {
    "home_id": "83105665",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "217": {
    "home_id": "74518052",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "218": {
    "home_id": "140606109",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "219": {
    "home_id": "108856994",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "220": {
    "home_id": "97159831",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "221": {
    "home_id": "123815611",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "222": {
    "home_id": "90487663",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "223": {
    "home_id": "69420282",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "224": {
    "home_id": "120023182",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "226": {
    "home_id": "127750044",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "227": {
    "home_id": "127750043",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "228": {
    "home_id": "127750042",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "229": {
    "home_id": "127750041",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "230": {
    "home_id": "140604690",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "231": {
    "home_id": "140604689",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "232": {
    "home_id": "140604688",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "233": {
    "home_id": "140604687",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "234": {
    "home_id": "127750059",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "235": {
    "home_id": "127750058",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "236": {
    "home_id": "127750057",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "237": {
    "home_id": "127750056",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "238": {
    "cat_id": "138,139,141",
    "tag_id": "104",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "240": {
    "cat_id": "154",
    "canvas": "short",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "241": {
    "tag_id": "406",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "244": {
    "tag_id": "1772",
    "canvas": "short",
    "img_type": "short",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "245": {
    "canvas": "short",
    "tag_id": "695",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "247": {
    "home_id": "84383869",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "248": {
    "home_id": "127749943",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "249": {
    "home_id": "127749942",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "250": {
    "home_id": "127749941",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "251": {
    "home_id": "127749940",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "252": {
    "home_id": "127749939",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "253": {
    "cat_id": "138,139,141",
    "tag_id": "107,466,469",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "254": {
    "cat_id": "138,139,141",
    "tag_id": "336",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "255": {
    "cat_id": "56",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "256": {
    "home_id": "51",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "257": {
    "cat_id": "56",
    "tag_id": "104,1753,1756,1750,619,515,687,1091,1185,620,668,689,616,699,618,1166",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "258": {
    "cat_id": "140",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "259": {
    "cat_id": "56",
    "tag_id": "107",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "260": {
    "cat_id": "56",
    "tag_id": "336,694",
    "canvas": "long",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "262": {
    "home_id": "127749971",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "263": {
    "home_id": "140147675",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  },
  "264": {
    "home_id": "140606247",
    "order": "hot",
    "page": 1,
    "page_size": 24,
    "position": "normal",
    "ad_code": "app_data_list,app_data_list_vertical"
  }
};

async function txServerOptions(kind, channel, params) {
  // 板块、标签、筛选参数已写死在组件里，不再请求 /options。
  return null;
}
async function txChannelMap(params) {
  return TX_CHANNELMAP_STATIC;
}
async function txBlockFilter(section, params) {
  return TX_BLOCKFILTERS_STATIC[String(section)] || null;
}
async function txSectionItems(section, order, page, params) {
  var f = await txBlockFilter(section, params);
  if (!f) return null;
  var sd = {};
  for (var k in f) if (Object.prototype.hasOwnProperty.call(f, k)) sd[k] = f[k];
  sd.order = TX_V3_ORDER[order] || order || "new";
  sd.page = String(page);
  try {
    var res = await txCached("/search/movie", sd, params, 0);
    var rows = (res && res.data) || (Array.isArray(res) ? res : []);
    var list = [];
    for (var i = 0; i < rows.length; i++) {
      var m = rows[i];
      if (m && String(m.type || "") === "ad") continue;
      list.push(m);
    }
    return list;
  } catch (e) {
    console.log("板块完整列表读取失败：" + (e && e.message ? e.message : String(e)));
    return null;
  }
}

var TX_TAG_CACHE = "tx_vlog_capy_tags_v1";
var TX_TAG_TTL = 6 * 3600 * 1000;
async function loadTagOptions(params) {
  params = params || capCtx();
  var fallback = [{ title: "全部标签", value: "" }];
  var now = Date.now();
  var fromServer = await txServerOptions("tags", "", params);
  if (fromServer && fromServer.length >= 20) {
    try { Widget.storage.set(TX_TAG_CACHE, JSON.stringify({ t: now, items: fromServer })); } catch (e) {}
    return fromServer;
  }
  var cache = null;
  try { cache = JSON.parse(Widget.storage.get(TX_TAG_CACHE) || "null"); } catch (e) {}
  if (cache && cache.t && now - cache.t < TX_TAG_TTL && cache.items && cache.items.length) return cache.items;
  var channels = ["1", "2", "4", "7", "8", "9"];
  var tags = {};
  for (var ci = 0; ci < channels.length; ci++) {
    try {
      var sections = await txApi("/movie/navBlock", { id: channels[ci], page: "1" }, params, false);
      for (var si = 0; si < (sections || []).length; si++) {
        var items = (sections[si] && sections[si].items) || [];
        for (var ii = 0; ii < items.length; ii++) {
          var ts = (items[ii] && items[ii].tags) || [];
          for (var ti = 0; ti < ts.length; ti++) {
            var t = ts[ti];
            if (t && typeof t === "object" && t.id && t.name) tags[String(t.id)] = String(t.name);
            else if (typeof t === "string" && t) tags[t] = t;
          }
        }
      }
    } catch (e) {
      console.log("动态标签：频道 " + channels[ci] + " 读取失败，跳过", e && e.message ? e.message : String(e));
    }
  }
  var ids = Object.keys(tags);
  if (ids.length < 20) return fallback;
  var out = [{ title: "全部标签", value: "" }];
  for (var oi = 0; oi < ids.length; oi++) out.push({ title: tags[ids[oi]], value: ids[oi] });
  try { Widget.storage.set(TX_TAG_CACHE, JSON.stringify({ t: now, items: out })); } catch (e) {}
  return out;
}

var TX_SECTION_CACHE = "tx_vlog_capy_sections_v1";
var TX_SECTION_TTL = 6 * 3600 * 1000;
async function loadSectionOptions(params) {
  params = params || capCtx();
  var channel = String(params.channel || "1");
  var cacheKey = TX_SECTION_CACHE + "_" + channel;
  var fallback = [{ title: "全部板块", value: "" }];
  var now = Date.now();
  var kind = TX_V3_FILTER[channel] ? "v3tags" : "sections";
  var fromServer = await txServerOptions(kind, channel, params);
  if (fromServer && fromServer.length >= 3) {
    try { Widget.storage.set(cacheKey, JSON.stringify({ t: now, items: fromServer })); } catch (e) {}
    return fromServer;
  }
  var cache = null;
  try { cache = JSON.parse(Widget.storage.get(cacheKey) || "null"); } catch (e) {}
  if (cache && cache.t && now - cache.t < TX_SECTION_TTL && cache.items && cache.items.length) return cache.items;
  var names = {};
  if (TX_V3_FILTER[channel]) {
    try {
      var nf = await txApi("/movie/navFilter", { id: channel }, params, false);
      var d = nf && nf.data ? nf.data : nf;
      var tags = (d && d.tags) || [];
      for (var ti = 0; ti < tags.length; ti++) {
        if (tags[ti] && tags[ti].id && tags[ti].name) names[String(tags[ti].id)] = String(tags[ti].name);
      }
    } catch (e) {
      console.log("板块动态获取失败：频道 " + channel + " 筛选项", e && e.message ? e.message : String(e));
    }
  } else {
    var pages = channel === "1" ? 3 : 1;
    for (var pg = 1; pg <= pages; pg++) {
      try {
        var sections = await txApi("/movie/navBlock", { id: channel, page: String(pg) }, params, false);
        for (var i = 0; i < (sections || []).length; i++) {
          var sec = sections[i], sid = String(sec && sec.id || "");
          if (!sid || sid === "-1" || sid === "-3") continue;
          if (!sec.name) continue;
          if (!names[sid]) names[sid] = String(sec.name);
        }
      } catch (e) {
        console.log("板块动态获取失败：频道 " + channel + " 第 " + pg + " 页，跳过", e && e.message ? e.message : String(e));
      }
    }
  }
  var ids = Object.keys(names);
  if (ids.length < 2) return fallback;
  var out = [{ title: "全部板块", value: "" }];
  for (var oi = 0; oi < ids.length; oi++) out.push({ title: names[ids[oi]], value: ids[oi] });
  try { Widget.storage.set(cacheKey, JSON.stringify({ t: now, items: out })); } catch (e) {}
  return out;
}

// ===== 列表入口 =====
async function loadHome(params) {
  params = params || {};
  capSaveParams(params);
  var page = Number(params.page) || 1;
  var section = String(params.section || "");
  var order = String(params.order || "new");
  var sections;
  if (section) {
    var full = await txSectionItems(section, order, page, params);
    if (full) return txUnique(full.filter(txHasImg).map(function (m) { return txItem(m, ""); }));
    var cmap = await txChannelMap(params);
    var owner = cmap[section] || "";
    sections = (owner && owner !== "1")
      ? await txChannelSections(owner, order, page, params)
      : await txCached("/movie/navBlock", { id: "1", page: String(page), order: order }, params, 0) || [];
  } else {
    var homeFilter = TX_BLOCKFILTERS_STATIC["1"] || null;
    if (homeFilter) {
      var sd = {};
      for (var fk in homeFilter) if (Object.prototype.hasOwnProperty.call(homeFilter, fk)) sd[fk] = homeFilter[fk];
      sd.order = TX_V3_ORDER[order] || order || "new";
      sd.page = String(page);
      try {
        var res = await txCached("/search/movie", sd, params, 0);
        var rows = (res && res.data) || (Array.isArray(res) ? res : []);
        var full = [];
        for (var ri = 0; ri < rows.length; ri++) {
          var rm = rows[ri];
          if (rm && String(rm.type || "") === "ad") continue;
          full.push(rm);
        }
        if (full.length) return txUnique(full.filter(txHasImg).map(function (m) { return txItem(m, "精选"); }));
      } catch (e) {
        console.log("精选完整列表读取失败：" + (e && e.message ? e.message : String(e)));
      }
    }
    sections = await txCached("/movie/navBlock", { id: "1", page: String(page), order: order }, params, 0) || [];
  }
  var out = [];
  for (var i = 0; i < sections.length; i++) {
    var s = sections[i];
    if (String(s.id) === "-1" || String(s.id) === "-3") continue;
    if (section && String(s.id) !== section) continue;
    var items = s.items || [];
    for (var j = 0; j < items.length; j++) if (txHasImg(items[j])) out.push(txItem(items[j], s.name));
  }
  return txUnique(out);
}

async function txChannelSections(channelId, order, page, params) {
  var v3 = TX_V3_FILTER[channelId];
  if (v3) {
    var sd = {};
    for (var vk in v3) if (Object.prototype.hasOwnProperty.call(v3, vk)) sd[vk] = v3[vk];
    sd.order = TX_V3_ORDER[order || "new"] || "new";
    sd.page = String(page);
    try {
      var res = await txCached("/search/movie", sd, params, 0);
      var rows = (res && res.data) || (Array.isArray(res) ? res : []);
      var list = [];
      for (var ri = 0; ri < rows.length; ri++) {
        var rm = rows[ri];
        if (rm && String(rm.type || "") === "ad") continue;
        list.push(rm);
      }
      return [{ id: channelId, name: "", style: "4", items: list }];
    } catch (e) {
      console.log("video_3 频道 " + channelId + " 读取失败", e && e.message ? e.message : String(e));
      return [];
    }
  }
  var data = { id: channelId, page: String(page) };
  var base = TX_CHANNEL_FILTER[channelId] || {};
  for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) data[k] = base[k];
  data.order = order || "new";
  try { return await txCached("/movie/navBlock", data, params, 0) || []; }
  catch (e) { console.log("频道 " + channelId + " 读取失败", e && e.message ? e.message : String(e)); return []; }
}

async function loadBlocks(params) {
  params = params || {};
  capSaveParams(params);
  var channel = String(params.channel || "");
  var block = String(params.section || params.block || "");
  var tag = String(params.tag || "");
  var order = params.order || "new";
  var page = Number(params.page) || 1;
  if (!channel && block) {
    var cmap = await txChannelMap(params);
    if (cmap[block]) channel = cmap[block];
  }
  if (!channel) channel = "1";
  var channels = [channel];
  var out = [];
  if (block && !TX_V3_FILTER[channel]) {
    var full = await txSectionItems(block, order, page, params);
    if (full) {
      for (var fi = 0; fi < full.length; fi++) {
        if (tag && !txHasTag(full[fi], tag)) continue;
        if (txHasImg(full[fi])) out.push(txItem(full[fi], ""));
      }
      return txUnique(out);
    }
  }
  for (var ci = 0; ci < channels.length; ci++) {
    var sections = await txChannelSections(channels[ci], order, page, params);
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s], sid = String(sec.id);
      if (sid === "-1" || sid === "-3") continue;
      var isV3 = !!TX_V3_FILTER[channels[ci]];
      if (block && !isV3 && sid !== block) continue;
      var blockTag = isV3 ? block : "";
      var items = sec.items || [];
      for (var j = 0; j < items.length; j++) {
        var m = items[j];
        if (tag && !txHasTag(m, tag)) continue;
        if (blockTag && !txHasTag(m, blockTag)) continue;
        if (!txHasImg(m)) continue;
        out.push(txItem(m, sec.name));
      }
    }
  }
  return txUnique(out);
}

async function loadTag(params) {
  params = params || {};
  capSaveParams(params);
  var tag = String(params.tag || "");
  var page = Number(params.page) || 1;
  if (!tag) return [];
  var out = [];
  var channels = Object.keys(TX_CHANNEL_FILTER);
  for (var ci = 0; ci < channels.length; ci++) {
    var sections = await txChannelSections(channels[ci], "new", page, params);
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s], sid = String(sec.id);
      if (sid === "-1" || sid === "-3") continue;
      var items = sec.items || [];
      for (var j = 0; j < items.length; j++) {
        if (txHasImg(items[j]) && txHasTag(items[j], tag)) out.push(txItem(items[j], sec.name));
      }
    }
  }
  return txUnique(out);
}

async function search(params) {
  params = params || {};
  capSaveParams(params);
  var kw = String(params.keyword || "").trim();
  if (!kw) return [];
  var page = Number(params.page) || 1;
  try {
    var d = await txCached("/search/movie", { keyword: kw, page: String(page), page_size: "20", position: "search" }, params, 0);
    var rows = Array.isArray(d) ? d : ((d && d.data) || []);
    if (rows.length) return txUnique(rows.map(function (m) { return txItem(m, "搜索"); }));
  } catch (e) { console.log("在线搜索不可用，改用本地筛选", e); }
  var out = [];
  for (var p = 1; p <= 2; p++) {
    var sections = await txCached("/movie/navBlock", { id: "1", page: String(p) }, params, 0) || [];
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (String(s.id) === "-1" || String(s.id) === "-3") continue;
      for (var j = 0; j < (s.items || []).length; j++) {
        var m = s.items[j];
        if (String(m.name || "").toLowerCase().indexOf(kw.toLowerCase()) >= 0) out.push(txItem(m, s.name));
      }
    }
  }
  return txUnique(out);
}

// ===== 分类入口（CapyPlayer 的 category 模块）=====
async function loadChannelCategories(params) {
  capSaveParams(params || {});
  var order = String((params && params.order) || "new");
  var out = [];
  for (var i = 0; i < TX_CHANNELS.length; i++) {
    var c = TX_CHANNELS[i];
    out.push({
      id: "ch-" + c.value,
      name: c.title,
      params: { channel: c.value, order: order, section: "", tag: "", page: 1 }
    });
  }
  return out;
}
async function loadSectionCategories(params) {
  params = params || {};
  capSaveParams(params);
  var channel = String(params.channel || "1");
  var order = String(params.order || "new");
  var opts = await loadSectionOptions(params);
  var out = [];
  for (var i = 0; i < opts.length; i++) {
    var o = opts[i];
    out.push({
      id: "sec-" + channel + "-" + (o.value || "all"),
      name: o.title,
      params: { channel: channel, order: order, section: o.value, tag: "", page: 1 }
    });
  }
  return out;
}
async function loadTagCategories(params) {
  params = params || {};
  capSaveParams(params);
  var opts = await loadTagOptions(params);
  var out = [];
  for (var i = 0; i < opts.length; i++) {
    var o = opts[i];
    out.push({
      id: "tag-" + (o.value || "all"),
      name: o.title,
      params: { tag: o.value, page: 1 }
    });
  }
  return out;
}

// ===== 详情与播放线路 =====
async function capPlaySources(id, ctx, detail) {
  ctx = ctx || capCtx();
  var base = txPlayDomain(ctx);
  var mode = String(ctx.play_mode || "phone").trim();
  // 服务器解析：后台经 Worker 拿播放路径，只回相对路径，手机端拼域名。
  if (mode === "server" && TX_RELAY_BASE) {
    try {
      var url = TX_RELAY_BASE + "/playurl?id=" + encodeURIComponent(id);
      var r = await Widget.http.get(url, { timeout: 35 });
      var j = capRespJson(r);
      if (j && j.ok === true && Array.isArray(j.links) && j.links.length) {
        var out = j.links.map(function (l, idx) {
          return { id: "line-" + (idx + 1), title: l.name || ("线路 " + (idx + 1)),
            videoUrl: txAbs(l.path || "", base), isDefault: idx === 0, customHeaders: {} };
        }).filter(function (x) { return !!x.videoUrl; });
        if (out.length) return out;
      }
      console.log("服务器解析播放链接失败，回退手机端解析：" + (j && j.error ? j.error : "无有效线路"));
    } catch (e) {
      console.log("服务器解析播放链接异常，回退手机端解析：" + (e && e.message ? e.message : String(e)));
    }
  }
  // 手机端解析（默认）：播放链接走 Worker，复用详情缓存。
  var m = detail || await txCached("/movie/detail", { id: id }, ctx, 180000, true);
  return (m.play_links || []).map(function (l, idx) {
    return { id: "line-" + (idx + 1), title: l.name || l.code || ("线路 " + (idx + 1)),
      videoUrl: txAbs(l.m3u8_url || "", base), isDefault: idx === 0, customHeaders: {} };
  }).filter(function (x) { return !!x.videoUrl; });
}

async function loadDetail(link) {
  var id = String(link || "").replace(/^tx:/, "");
  var ctx = capCtx();
  var m = await txCached("/movie/detail", { id: id }, ctx, 0, true);
  var cast = [];
  var actors = m.actors || m.user_id || [];
  for (var i = 0; i < actors.length; i++) {
    var nm = String(actors[i].nickname || actors[i].username || "");
    if (!nm) continue;
    cast.push({ name: nm, character: "演员", profileUrl: txImg(actors[i].headico || ""), order: i });
  }
  var tags = [];
  var ts = m.tags || [];
  for (var j = 0; j < ts.length; j++) {
    var tn = typeof ts[j] === "object" ? (ts[j].name || "") : String(ts[j]);
    if (tn) tags.push(String(tn));
  }
  var sources = await capPlaySources(id, ctx, m);
  return {
    id: "tx:" + id,
    title: m.name || "未命名",
    description: m.description || "",
    posterUrl: txImg(m.img || ""),
    backdropUrl: txImg(m.img || ""),
    mediaType: "movie",
    tags: tags.slice(0, 20),
    credits: { directors: [], cast: cast },
    releaseDate: m.show_at || "",
    duration: txDuration(m.duration),
    rating: m.score || m.rating || "",
    playSources: sources,
    customHeaders: {}
  };
}
