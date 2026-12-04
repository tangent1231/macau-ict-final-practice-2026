globalThis.CLOUD_QUESTIONS = [
  {
    "topic": "大數據",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第60頁・高職組第1題",
    "q": "校園平台每天凌晨才用 Hive 彙總前一天的借閱紀錄。按書中的 MRS 叢集分類，只考慮這項負載，應選哪一類？",
    "options": [
      "分析叢集",
      "流式叢集",
      "用於內容分發的邊緣節點群組",
      "必須選混合叢集"
    ],
    "correct": 0,
    "why": "每天對一批已累積的紀錄做統計，是離線批次分析，與分析叢集的用途相符。",
    "concept": "大數據處理",
    "tag": "書中考點",
    "id": "CLD-001",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第60頁・高職組第1題",
    "q": "社團把純文字檔案載入指定以 SequenceFile 儲存的 Hive 表，系統提示檔案格式不符。負責人應優先檢查甚麼？",
    "options": [
      "是否把所有欄位都改成整數",
      "來源的實際編碼格式與目標表的儲存格式是否相容",
      "來源檔案的副檔名是否已改成 .seq",
      "各欄的名稱是否按字母排序"
    ],
    "correct": 1,
    "why": "SequenceFile 是特定儲存格式。改副檔名或欄位名稱不會改變檔案的實際格式。",
    "concept": "大數據處理",
    "tag": "書中考點",
    "id": "CLD-002",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第60頁・高職組第2題",
    "q": "場館要在入場紀錄抵達後數秒內更新各閘口的人流。哪種設計最切合要求？",
    "options": [
      "每晚把當天紀錄匯出，再用 Hive 彙總",
      "月底將所有紀錄複製到試算表再加總",
      "停止所有資料寫入後才開始統計",
      "由 Kafka 接收事件，再用 Flink 持續計算"
    ],
    "correct": 3,
    "why": "Kafka 可承接持續到達的事件，Flink 可在事件流上持續計算，適合低延遲統計。",
    "concept": "大數據處理",
    "tag": "書中考點",
    "id": "CLD-003",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第60頁・高職組第3題",
    "q": "要把數百篇社團通告轉為數值特徵，並突出「在特定通告常見、在其餘通告少見」的詞。應選哪種方法？",
    "options": [
      "將每篇通告的全部詞賦予相同權重",
      "按文章長度為每個詞賦值",
      "TF-IDF 權重",
      "只記錄詞的首字筆畫數"
    ],
    "correct": 2,
    "why": "TF 反映詞在該文件的出現頻率，IDF 降低在許多文件都出現的詞的權重。",
    "concept": "文字特徵",
    "tag": "書中考點",
    "id": "CLD-004",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第60–61頁・高職組第4題",
    "q": "隊伍把資料分成五份，輪流留一份評估，其餘四份訓練，最後彙總五輪結果。這樣做能直接回答甚麼問題？",
    "options": [
      "每個特徵是否對預測結果有因果作用",
      "哪一筆資料會令所有參數停止更新",
      "此次訓練是否必定到達全局最優解",
      "模型在不同留出樣本上的表現是否穩定"
    ],
    "correct": 3,
    "why": "交叉驗證以不同切分估計模型的泛化表現。它可揭示表現波動，本身不能消除過擬合。",
    "concept": "模型評估",
    "tag": "書中考點",
    "id": "CLD-005",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第61頁・高職組第5題",
    "q": "地圖中的人流熱點沿彎曲街道聚集，另有少量零散位置。團隊不知道有幾個熱點，希望把離群位置另行標記。哪種方法最契合？",
    "options": [
      "固定分成三組的 k-means",
      "以鄰域密度找出群組的 DBSCAN",
      "用已標註地點訓練監督式分類器",
      "直接對全部位置算一個平均座標"
    ],
    "correct": 1,
    "why": "DBSCAN 可找出形狀不規則的密集區，也能把未歸入群組的點標為噪聲，毋須預先指定群數。",
    "concept": "聚類分析",
    "tag": "書中考點",
    "id": "CLD-006",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第61–62頁・高職組第6題",
    "q": "按書中介紹的 ModelArts 自動學習流程，學生要建立校園植物圖片分類器。哪項工作最適合由學生先準備？",
    "options": [
      "手工寫好每一層神經網絡才上傳資料",
      "只提交應用程式名稱，讓平台推算校園品種",
      "先把所有品種的照片改成同一個標籤",
      "蒐集有代表性的圖片，核對各品種標籤"
    ],
    "correct": 3,
    "why": "自動學習可簡化模型設計、訓練與部署，分類模型仍需要符合任務的樣本及可靠標註。",
    "concept": "華為 AI 平台",
    "tag": "書中考點",
    "id": "CLD-007",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第62頁・高職組第7題",
    "q": "一個分類器對常見類別幾乎全答對，但對佔比 2% 的稀有類別幾乎全漏掉。隊伍要先確認哪項訓練資料問題？",
    "options": [
      "測試簡報是否只顯示整體成績",
      "全部圖片是否用了同一種檔名長度",
      "模型輸出的類別名稱是否夠長",
      "稀有類別的樣本數與變化是否足夠"
    ],
    "correct": 3,
    "why": "類別樣本失衡可能令模型偏向常見類別，應先檢查各類別的數量及代表性。",
    "concept": "模型評估",
    "tag": "書中考點",
    "id": "CLD-008",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第62–63頁・高職組第8題",
    "q": "校方以 SMS 主機遷移服務搬遷舊伺服器。網絡可達且金鑰有效，但代理程式回報請求時間偏差過大，無法註冊。應先處理哪一項？",
    "options": [
      "更換資料庫查詢語言",
      "校準來源伺服器的系統時間",
      "擴充目標硬碟容量",
      "把備份檔案重新壓縮"
    ],
    "correct": 1,
    "why": "具時效的簽署請求依賴準確系統時間；時鐘偏差與此處的註冊錯誤直接相關。",
    "concept": "雲端遷移",
    "tag": "書中考點",
    "id": "CLD-009",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第63頁・高職組第9題",
    "q": "甲 VPC 內的服務只需存取乙 VPC 提供的一個指定服務，兩邊毋須整體網絡互通。應優先考慮哪種連線？",
    "options": [
      "把兩邊全部服務搬到同一子網",
      "把整個乙 VPC 開放給互聯網存取",
      "由甲建立 VPC 終端節點，連向乙的終端節點服務",
      "為兩邊所有子網設定全面雙向可達"
    ],
    "correct": 2,
    "why": "終端節點可讓使用端透過私有連線存取指定服務，符合有限範圍的互通需求。",
    "concept": "雲端網絡",
    "tag": "書中考點",
    "id": "CLD-010",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第63–64頁・高職組第10題",
    "q": "校方要以 VPN 將本地機房接到新建的雲端 VPC。哪個先後關係符合書中方案的資源依賴？",
    "options": [
      "先測試端到端業務，之後才規劃兩端連線",
      "先刪除本地閘道，再要求它連接雲端",
      "先建立 VPC，再建立對應的 VPN 閘道",
      "先建立依附雲端閘道的 VPN 連線，之後才建立該閘道"
    ],
    "correct": 2,
    "why": "雲端 VPN 閘道要有對應網絡，VPN 連線也需要相應的閘道資源，兩端配置完成後才能驗證業務。",
    "concept": "雲端網絡",
    "tag": "書中考點",
    "id": "CLD-011",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第64頁・高職組第11題",
    "q": "活動報名平台的圖片載入很快，但每次查詢即時名額仍要等數秒。監控顯示 RDS 的讀取負載已滿，應先試哪項改動？",
    "options": [
      "把首頁的圖片改成更小尺寸",
      "只在 CDN 增加活動海報的快取期",
      "將可容許短暫資料延遲的查詢分流到唯讀實例",
      "更換瀏覽器的快取圖示"
    ],
    "correct": 2,
    "why": "瓶頸是資料庫讀取。唯讀實例可分擔適合的查詢，分流時需考慮副本延遲及查詢的一致性要求。",
    "concept": "雲端效能",
    "tag": "書中考點",
    "id": "CLD-012",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第64–65頁・高職組第12題",
    "q": "借閱紀錄的「等候分鐘」有缺值，其他列亦有偏高的極端值。若已決定以該欄的典型數值填補缺值，選哪種統計量較不易受極端值拉高？",
    "options": [
      "全欄數值的總和",
      "該欄最大值",
      "在訓練資料計算的中位數",
      "高於平均值的最大離群值"
    ],
    "correct": 2,
    "why": "中位數由排序位置決定，較少受個別極端值影響。填補規則應在訓練集上估計。",
    "concept": "資料前處理",
    "tag": "書中考點",
    "id": "CLD-013",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第65頁・高職組第13題",
    "q": "用伯努利樸素貝葉斯分析留言，特徵只記錄指定詞是否出現。一則留言把同一個詞由一次改成五次，其他詞不變。該詞的輸入特徵怎樣變？",
    "options": [
      "會改為「未出現」",
      "由 1 變為 5",
      "由 5 變為 1/5",
      "仍是「出現」"
    ],
    "correct": 3,
    "why": "伯努利詞特徵記錄有或無；按出現次數建模則是多項式詞袋模型的常見做法。",
    "concept": "文字分類",
    "tag": "書中考點",
    "id": "CLD-014",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第65–66頁・高職組第14題",
    "q": "字幕工具會在整句說完後才判斷詞義，希望同時利用目標詞之前和之後的用詞。哪個結構最直接符合？",
    "options": [
      "只讀取前文的單向 RNN",
      "只記錄各詞總數的詞袋",
      "雙向 LSTM",
      "僅對句子長度做線性迴歸"
    ],
    "correct": 2,
    "why": "雙向 LSTM 分別從前往後、從後往前編碼序列，因而可結合目標位置兩側的資訊。",
    "concept": "序列模型",
    "tag": "書中考點",
    "id": "CLD-015",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第65–66頁・高職組第14題",
    "q": "隊伍在同一裝置測試 GRU 和 LSTM，發現 GRU 較快。哪個結論可由這次結果支持？",
    "options": [
      "GRU 在任何資料集的準確率必定較高",
      "LSTM 只能處理固定長度的一個詞",
      "此測試下 GRU 較快，預測品質仍須用相同評估資料比較",
      "GRU 沒有控制資訊流動的門"
    ],
    "correct": 2,
    "why": "GRU 的門控結構通常較簡單，但運算速度與預測品質是不同指標，準確率需按任務實測。",
    "concept": "序列模型",
    "tag": "書中考點",
    "id": "CLD-016",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第66頁・高職組第15題",
    "q": "訓練時連續數步的梯度在某方向一致，在另一方向卻反覆來回。哪種調整利用過往更新方向以減少來回擺動？",
    "options": [
      "把所有標籤改成同一類",
      "在梯度更新加入動量項",
      "停止計算損失函數",
      "把驗證集和訓練集交換名稱"
    ],
    "correct": 1,
    "why": "動量會累積過往更新方向，使持續一致的方向得到加強，而部分相反方向的更新互相抵消。",
    "concept": "模型優化",
    "tag": "書中考點",
    "id": "CLD-017",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第66–67頁・高職組第16題",
    "q": "深層網絡訓練時，輸出附近的梯度仍明顯，靠近輸入的多層梯度卻長期接近零。監測結果最符合哪個問題？",
    "options": [
      "梯度爆炸",
      "樣本儲存格式不符",
      "梯度消失",
      "預測類別數太多而無法分詞"
    ],
    "correct": 2,
    "why": "梯度逐層反傳時可能衰減，導致早期層的參數難以得到有效更新。",
    "concept": "模型優化",
    "tag": "書中考點",
    "id": "CLD-018",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第67頁・高職組第17題",
    "q": "學校要用 OMS 搬遷活動相片，白天遷移會與視像課爭用同一條線路。哪種安排較合適？",
    "options": [
      "全日維持最高遷移頻寬",
      "上課時限制遷移頻寬，下課後再增加配額",
      "把遷移結果通知改為每分鐘一次",
      "把所有物件改成同一名稱"
    ],
    "correct": 1,
    "why": "分時控制遷移流量可把頻寬留給日間業務，並在較空閒時段加快搬遷。",
    "concept": "雲端遷移",
    "tag": "書中考點",
    "id": "CLD-019",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第67頁・高職組第17題",
    "q": "遷移數千張相片途中網絡中斷。按書中 OMS 的進度記錄機制，恢復時怎樣做可避免重複傳送？",
    "options": [
      "為每張已完成相片改名後再全部傳送",
      "先清空目的端，再重傳全部相片",
      "只根據本地相簿的排序猜測中斷點",
      "核對任務進度，再續傳未完成的物件"
    ],
    "correct": 3,
    "why": "遷移服務記錄已完成的進度，任務恢復後可接續處理，毋須重傳已完成的物件。",
    "concept": "雲端遷移",
    "tag": "書中考點",
    "id": "CLD-020",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "設計室從控制台連到一台雲主機的桌面，卻下載不到軟件。已知該主機只有私有 IP，亦沒有 NAT 或代理出口。哪項調整直接為主機提供公網出口？",
    "options": [
      "把操作員電腦的 IP 改成主機的私有 IP",
      "增加主機的圖像處理核心",
      "為主機綁定彈性公網 IP，並核對出站規則",
      "提升遠端桌面的顯示解像度"
    ],
    "correct": 2,
    "why": "能從控制台操作主機，只能證明管理通道可用。主機對外連線另需可達的公網出口與相應規則。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第68頁，第18題",
    "concept": "雲端網絡",
    "tag": "書中考點",
    "id": "CLD-021",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "直播平台有兩種容量不足：熱門服務的副本太少，叢集也沒有額外節點可承載新副本。HPA 與 CA 應怎樣配合？",
    "options": [
      "HPA 新增節點，CA 設定每個節目的畫質",
      "HPA 調整工作負載副本數，CA 調整叢集節點數",
      "HPA 增加資料庫備份，CA 複製每項服務",
      "HPA 更換映像版本，CA 調整資料表索引"
    ],
    "correct": 1,
    "why": "HPA 處理工作負載的水平擴縮，CA 處理可承載這些工作負載的節點容量。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第68–69頁，第19題",
    "concept": "容器與微服務",
    "tag": "書中考點",
    "id": "CLD-022",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "測試團隊想讓小部分請求先試用新版查詢服務，觀察穩定後才逐步擴大。哪個安排符合這項目標？",
    "options": [
      "同一刻把所有請求轉往新版，觀察一週",
      "先刪除舊版，等所有使用者回報問題",
      "維持所有流量在舊版，僅把新版改名",
      "並行部署新舊版本，分批將流量轉往新版"
    ],
    "correct": 3,
    "why": "灰度發布讓新版先承接部分真實流量，並保留舊版作為調整空間。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第68–69頁，第19題",
    "concept": "容器與微服務",
    "tag": "書中考點",
    "id": "CLD-023",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "ECS 顯示主機運行正常，但負載均衡器判定服務不健康。應用實際監聽 8080，檢查卻連往 8081。應優先調整哪項設定？",
    "options": [
      "重新命名 ECS 並刷新主機清單",
      "把健康檢查連到實際提供服務的端口",
      "提高負載均衡器的付費額度",
      "增加兩個使用同樣錯誤設定的副本"
    ],
    "correct": 1,
    "why": "主機開機與應用端口可用屬於不同層次。檢查目標須與應用監聽位置相符。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第69頁，第20題",
    "concept": "雲端網絡",
    "tag": "書中考點",
    "id": "CLD-024",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "Hive 作業讀入指定執行主機上的新檔案，以整批新資料取代原表內容。指令中的 LOCAL 和 OVERWRITE 分別控制甚麼？",
    "options": [
      "輸入日期範圍及記錄去重規則",
      "目標資料表名稱及使用者權限",
      "檔案壓縮格式及資料排序方式",
      "檔案來源位置及是否覆寫既有資料"
    ],
    "correct": 3,
    "why": "LOCAL 指向本機檔案系統；OVERWRITE 表示以本次載入資料覆寫目標內容。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第70頁，本科組第1題",
    "concept": "大數據處理",
    "tag": "書中考點",
    "id": "CLD-025",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "摘要模型處理「小蓮找到了借出的書……她把它歸還圖書館」時，需要聯繫相隔多個詞的線索。Transformer 的哪項設計有助完成這件事？",
    "options": [
      "自注意力依據內容計算序列位置之間的關聯",
      "只保留每句第一個詞的向量",
      "把每個詞當成互不相關的類別",
      "把詞語按字母順序排成索引"
    ],
    "correct": 0,
    "why": "自注意力讓一個位置可參照序列中其他位置的表示，有助捕捉較遠的語境線索。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第70頁，本科組第2題",
    "concept": "自然語言處理",
    "tag": "書中考點",
    "id": "CLD-026",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "隊員要在昇騰設備上逐步查看 MindSpore 算子的中間結果。按書中運行模式，應配對哪兩項設定？",
    "options": [
      "動態圖（PyNative）與 Ascend",
      "靜態圖（Graph）與 CPU",
      "靜態圖（Graph）與 GPU",
      "動態圖（PyNative）與 CPU"
    ],
    "correct": 0,
    "why": "運行模式和設備目標是兩個選擇。逐步調試適用動態圖，題設的設備目標是 Ascend。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第70–71頁，本科組第3題",
    "concept": "AI 框架",
    "tag": "書中考點",
    "id": "CLD-027",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "路口相機一幀內同時拍到巴士、行人及單車。哪種輸出最能說明 YOLO 完成了物件偵測？",
    "options": [
      "每個偵測物件都有類別及其在影像中的邊界框",
      "每一幀只輸出一個拍攝時間",
      "整張影像只輸出平均亮度",
      "整張影像只獲得一個「繁忙」標籤"
    ],
    "correct": 0,
    "why": "物件偵測同時回答畫面中有甚麼，以及這些物件分別在哪裏。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第71頁，本科組第4題",
    "concept": "電腦視覺",
    "tag": "書中考點",
    "id": "CLD-028",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "零售團隊訓練多棵決策樹預測顧客會否購買。哪個額外設計最符合隨機森林？",
    "options": [
      "讓每棵樹完全複製第一棵樹的所有節點",
      "用下一棵樹專門按前一輪誤差修正預測",
      "只保留訓練集分數最高的一棵樹",
      "用抽樣資料建樹，在分裂時考慮隨機挑選的特徵，再綜合各樹預測"
    ],
    "correct": 3,
    "why": "隨機取樣及特徵選取使樹之間產生差異；綜合多棵樹的判斷才發揮集成效果。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第71–72頁，本科組第5題",
    "concept": "機器學習",
    "tag": "書中考點",
    "id": "CLD-029",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "訂餐系統平日流量低，節日高峰難以預料；應用層使用 ECS，資料庫已有主備與備份安排。應用層再配搭甚麼，才能自動增加實例並分攤請求？",
    "options": [
      "彈性伸縮 AS 與負載均衡 ELB",
      "資料快遞 DES 與雲儲存網關 CSG",
      "主機遷移 SMS 與資料複製 DRS",
      "日誌服務 LTS 與物件儲存 OBS"
    ],
    "correct": 0,
    "why": "AS 隨負載改變實例數量，ELB 再把請求分送到可用的後端。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第72頁，本科組第6題",
    "concept": "雲端架構",
    "tag": "書中考點",
    "id": "CLD-030",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "攝影社有一批龐大的舊相片，網絡不足以在限期內傳完；其後每月仍會新增少量相片。目的地是 OBS。哪個分期方案合適？",
    "options": [
      "用負載均衡器把本地磁碟直接變成 OBS 桶",
      "先用監控服務收集相片，再由日誌轉成原圖",
      "每新增一張相片，便安排一次實體運送",
      "舊資料以 DES 離線搬遷，日後增量以 CSG 連接 OBS"
    ],
    "correct": 3,
    "why": "大批存量可用離線方式避開頻寬瓶頸，日常增量則可經雲儲存網關持續同步。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第72–73頁，本科組第7題",
    "concept": "雲端遷移",
    "tag": "書中考點",
    "id": "CLD-031",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "多個 MySQL 分片要搬到雲端，並盡量縮短最後切換時的停寫期。哪種方案能在業務仍運作時追趕資料變更？",
    "options": [
      "停寫後逐表手工輸出，再開始建立目標架構",
      "只建立新的讀取帳號，保留兩套互不同步的資料",
      "只遷移中間件設定，讓歷史資料留在舊磁碟",
      "建立相容的分佈式目標架構，使用 DRS 全量遷移後接續增量同步"
    ],
    "correct": 3,
    "why": "先搬全量、持續追趕增量，待核對一致後切換，可把長時間搬運移到停寫窗口之外。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第73頁，本科組第8題",
    "concept": "雲端遷移",
    "tag": "書中考點",
    "id": "CLD-032",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "學校要即時搜尋兩個子系統最近 30 天的日誌，又要把舊資料長期封存。哪項設計方便分別排查兩個系統？",
    "options": [
      "只在 ECS 畫面截圖，30 天後手動刪除",
      "把兩個系統所有內容寫入無來源欄位的同一文字檔",
      "同一 LTS 日誌組下分設日誌流，配置 30 天檢索及轉存 OBS",
      "停用日誌採集，每月請兩個系統各匯出一次"
    ],
    "correct": 2,
    "why": "分流能辨認來源，LTS 滿足近期檢索，轉存 OBS 則支援較長期的保存需求。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第73–74頁，本科組第9題",
    "concept": "日誌與監控",
    "tag": "書中考點",
    "id": "CLD-033",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "準備訓練模型前，隊員要先估計每項特徵與預測目標之間共享多少資訊，暫時不選任何模型。哪個方法適合？",
    "options": [
      "只保留第一筆記錄中最大的數值",
      "按欄位名稱長度為特徵評分",
      "用互資訊為特徵評分",
      "按檔案建立時間排序"
    ],
    "correct": 2,
    "why": "互資訊量度兩個變量的統計依賴，可在建立特定預測模型前作特徵篩選。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第74–75頁，本科組第10題",
    "concept": "機器學習",
    "tag": "書中考點",
    "id": "CLD-034",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "電訊系統要快速查出某號碼在一段時間內的用量明細。使用 HBase 時，哪個列鍵設計最貼合這種查詢？",
    "options": [
      "每筆記錄只用隨機字串作列鍵，查詢時掃描全表",
      "只按手機屏幕大小設定列鍵",
      "把號碼與可排序的時間編碼組成列鍵",
      "把全月所有用戶的明細放在同一個列鍵"
    ],
    "correct": 2,
    "why": "已知號碼和時間範圍時，合適的複合列鍵可把讀取收窄到相應範圍。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第75頁，本科組第11題",
    "concept": "大數據查詢",
    "tag": "書中考點",
    "id": "CLD-035",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "校園巡檢車在陌生走廊移動，要邊估計自己在哪裏，邊建立環境地圖。這是哪一類任務？",
    "options": [
      "同步定位與建圖（SLAM）",
      "將整幅影像分類為室內或室外",
      "按使用者喜好推薦下一段影片",
      "把車載錄音轉成文字"
    ],
    "correct": 0,
    "why": "SLAM 同時處理自身位置估計與地圖建立，兩項工作互相提供依據。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第75–76頁，本科組第12題",
    "concept": "電腦視覺",
    "tag": "書中考點",
    "id": "CLD-036",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "車上兩台已校準相機從略有差別的位置看見同一障礙物。哪種線索有助估計障礙物距離？",
    "options": [
      "相機外殼的顏色",
      "物件在左右影像對應位置的視差",
      "兩張影像的檔名長度",
      "障礙物的類別標籤字數"
    ],
    "correct": 1,
    "why": "已知相機排列後，可利用左右視圖中對應點的位置差推算深度。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第75–76頁，本科組第12題",
    "concept": "電腦視覺",
    "tag": "書中考點",
    "id": "CLD-037",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "使用者說「把客廳調暗」，系統先轉成文字，再判斷要調低哪盞燈。這兩步依次屬於甚麼？",
    "options": [
      "聲紋比對、影像分割",
      "意圖理解、語音合成",
      "語音識別、意圖理解",
      "語音合成、物件追蹤"
    ],
    "correct": 2,
    "why": "語音識別處理聲音到文字，意圖理解再判斷命令對象和動作。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第76頁，本科組第13題",
    "concept": "語音與語言",
    "tag": "書中考點",
    "id": "CLD-038",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "某網絡結構已定型，稍後會重複執行大量推理。團隊願意先花時間編譯，以便對整幅計算圖做優化。應優先評估哪種模式？",
    "options": [
      "逐行手動執行每一層運算",
      "隨機切換 CPU 與 GPU",
      "MindSpore 的靜態圖模式",
      "只記錄日誌而略過模型執行"
    ],
    "correct": 2,
    "why": "靜態圖可先構建和編譯計算圖，再執行優化後的運算，適合評估固定結構的運行效率。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第76–77頁，本科組第14題",
    "concept": "AI 框架",
    "tag": "書中考點",
    "id": "CLD-039",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "閱讀推薦模型逐篇輸入學生讀過的文章，希望較早的興趣線索仍可影響後面的預測。LSTM 哪種結構支援這項需要？",
    "options": [
      "用門控調節記憶狀態中保留、加入及輸出的資訊",
      "只為每篇文章保留發表年份",
      "每處理一篇立即清除所有歷史狀態",
      "輸入前徹底打亂每位學生的閱讀順序"
    ],
    "correct": 0,
    "why": "LSTM 以記憶狀態及門控在時間步之間傳遞相關資訊，有助學習長期關聯。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第77頁，本科組第15題",
    "concept": "機器學習",
    "tag": "書中考點",
    "id": "CLD-040",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "隊員要比較不同的集成學習方法。哪一對方法都會結合多個基礎學習器形成預測？",
    "options": [
      "AdaBoost 與梯度提升",
      "單一支持向量機與單一決策樹",
      "線性迴歸與主成分分析",
      "單一線性迴歸與單一決策樹"
    ],
    "correct": 0,
    "why": "AdaBoost 和梯度提升都按輪次加入基礎學習器，再組合各輪的結果。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第77頁，本科組第16題",
    "concept": "機器學習",
    "tag": "書中考點",
    "id": "CLD-041",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "活動報名平台的推薦服務偶爾超時，但核心報名無須等候推薦。哪項安排較能避免故障拖慢整個流程？",
    "options": [
      "讓報名服務無限重試每項推薦請求",
      "所有報名一律等待推薦服務恢復",
      "每次推薦超時都重啟整個平台",
      "為推薦服務設逾時與熔斷，暫以預設清單回應"
    ],
    "correct": 3,
    "why": "將非核心依賴隔離並提供降級回應，可讓核心報名繼續處理。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第78頁，本科組第17題",
    "concept": "容器與微服務",
    "tag": "書中考點",
    "id": "CLD-042",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "網站分接入、應用及資料庫三層。哪項存取設定最能限制資料庫暴露範圍？",
    "options": [
      "資料庫只接受獲准應用層來源連往指定服務端口",
      "所有層都對公網開放資料庫端口",
      "讓訪客繞過應用直接連資料庫查詢",
      "把資料庫密碼寫在接入層公開頁面"
    ],
    "correct": 0,
    "why": "按層級和用途限制來源及端口，符合最小權限原則。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第78–79頁，本科組第18題",
    "concept": "雲端安全",
    "tag": "書中考點",
    "id": "CLD-043",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "開發部同事常加入或調職，主管希望按職責授權並保留個人操作紀錄。哪個 IAM 安排合適？",
    "options": [
      "每人共用同一組長期金鑰",
      "只按辦公室座位分配權限",
      "每人使用獨立身分，依職責加入已授權群組",
      "整個部門共用一名管理員帳號"
    ],
    "correct": 2,
    "why": "個人身分便於追溯操作，群組授權有助統一管理同類職責及人員異動。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第79–80頁，本科組第19題",
    "concept": "雲端安全",
    "tag": "書中考點",
    "id": "CLD-044",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "獲授權的測試團隊在自家預演環境做負載測試，一次下單請求經過五個微服務。要找出哪一段耗時最久，應先看哪種資料？",
    "options": [
      "該請求的分佈式呼叫鏈及各段耗時",
      "所有服務的建立日期",
      "產品目錄的檔案大小",
      "所有伺服器的合計磁碟容量"
    ],
    "correct": 0,
    "why": "呼叫鏈把同一請求跨服務的執行片段連起來，能比較各段的實際延遲。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第80頁，本科組第20題",
    "concept": "日誌與監控",
    "tag": "書中考點",
    "id": "CLD-045",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "聊天平台要向管理員提供「每日訊息量」及「手機品牌分佈」。哪項處理能直接得到這兩個統計？",
    "options": [
      "把每一條訊息都算作一台新手機",
      "只保存每天最後一條訊息",
      "按日期計訊息筆數，另按品牌統計指定期間的獨立用戶數",
      "將所有訊息內容依字母排序"
    ],
    "correct": 2,
    "why": "兩個指標的統計單位分別是訊息和用戶。先明確期間及去重單位，可避免活躍用戶重複放大品牌占比。",
    "ref": "考點改編自《华为ICT大赛实践赛云赛道真题解析》第80–81頁，第4.2.1節實驗背景",
    "concept": "大數據處理",
    "tag": "書中考點",
    "id": "CLD-046",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "教學區 VPC 使用 10.1.0.0/16，展覽區 VPC 使用 10.2.0.0/16。兩區的對等連接已建立，教學區要把前往展覽區的流量交給哪條路由？",
    "options": [
      "目的地 10.1.0.0/16，下一跳為對等連接",
      "目的地 10.2.0.0/16，下一跳為教學區本機",
      "目的地 10.2.0.0/16，下一跳為對等連接",
      "目的地 10.1.0.0/16，下一跳為展覽區主機"
    ],
    "correct": 2,
    "why": "目的地是要到達的對端網段，下一跳指出前往該處的出口。",
    "ref": "網上延伸 · 華為雲 VPC｜連通整個 VPC 網絡的對等連接配置示例",
    "source": "https://support.huaweicloud.com/usermanual-vpc/vpc_peering_0009.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-047",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "兩個 VPC 都計劃把整個 10.0.0.0/16 分配給自己的設備。若想透過對等連接互通全部設備，設計時應怎樣調整？",
    "options": [
      "為兩端安排互不重疊的網段",
      "在兩端使用一模一樣的主機地址",
      "把兩個 VPC 改成同一個顯示名稱",
      "只把路由條目的備註分成兩種顏色"
    ],
    "correct": 0,
    "why": "網段重疊時，目的地址可能同時指向本地及對端。規劃不同網段可以明確區分去向。",
    "ref": "網上延伸 · 華為雲 VPC｜連通整個 VPC 網絡的對等連接配置示例",
    "source": "https://support.huaweicloud.com/usermanual-vpc/vpc_peering_0009.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-048",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "展覽網站每星期六早上開場前都會迎來人潮，隊伍想提前加開兩台伺服器。哪項伸縮策略最切合？",
    "options": [
      "設定逢星期六指定時間執行的週期策略",
      "等 CPU 過熱才更換磁碟",
      "只在有伺服器故障時作健康檢查",
      "設定只在本週六執行一次的定時策略"
    ],
    "correct": 0,
    "why": "每週重複的尖峰具可預見性，週期策略可在負載升高前預備容量。",
    "ref": "網上延伸 · 華為雲 AS｜伸縮策略概述",
    "source": "https://support.huaweicloud.com/usermanual-as/zh-cn_topic_2019013003.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-049",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "線上問答會可能突然有大量聽眾加入，但團隊無法預測出現時間。若已有合適的 CPU 監控指標，應怎樣自動增加伺服器實例？",
    "options": [
      "將備份時間改到凌晨",
      "將首頁圖片移入另一個資料夾",
      "設定負載持續達到門檻時觸發的告警伸縮策略",
      "只在每月第一天固定增加一個實例"
    ],
    "correct": 2,
    "why": "告警策略可根據實際監控數據觸發擴容，適合不定時的負載變化。",
    "ref": "網上延伸 · 華為雲 AS｜伸縮策略概述",
    "source": "https://support.huaweicloud.com/usermanual-as/zh-cn_topic_2019013003.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-050",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "某伸縮組現有 4 個實例，最大數目設為 5。策略要求增加 3 個實例，且資源充足。本次伸縮最多可增至幾個？",
    "options": [
      "4 個",
      "5 個",
      "3 個",
      "7 個"
    ],
    "correct": 1,
    "why": "伸縮活動受該組的最大實例數限制，4 加 3 所得的 7 已超出上限。",
    "ref": "網上延伸 · 華為雲 AS｜伸縮策略概述",
    "source": "https://support.huaweicloud.com/usermanual-as/zh-cn_topic_2019013003.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-051",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "兩台後端伺服器 A、B 的權重相同。ELB 判定 A 健康、B 異常，兩者均已開啟健康檢查。新連線應送往哪裡？",
    "options": [
      "只送往 B",
      "送往 A",
      "先送 B，B 超時才送 A",
      "仍平均分給 A 和 B"
    ],
    "correct": 1,
    "why": "健康狀態會影響新流量的分派。仍有健康後端時，異常後端會被排除。",
    "ref": "網上延伸 · 華為雲 ELB｜配置健康檢查（獨享型）",
    "source": "https://support.huaweicloud.com/usermanual-elb/elb_ug_hc_0005.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-052",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "網站可正常回應 GET /ready，卻對 HEAD /ready 回傳「方法不支援」。健康檢查以 HEAD 請求該路徑而失敗，哪項修改最針對問題？",
    "options": [
      "改用後端支援的 GET 方法探測相同路徑",
      "把使用者登入時間延長",
      "維持 HEAD，增加首頁圖片大小",
      "維持 HEAD，替後端重新命名"
    ],
    "correct": 0,
    "why": "檢查方法必須受服務支援，否則服務運作正常仍可能被誤判。",
    "ref": "網上延伸 · 華為雲 ELB｜配置健康檢查（獨享型）",
    "source": "https://support.huaweicloud.com/usermanual-elb/elb_ug_hc_0005.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-053",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "q": "A 與 B 的網段不重疊，主機和安全規則均正常。A 已有指向 B 的對等連接路由，但 B 沒有返回 A 的路由。要完成雙向通訊，應在哪裡補設定？",
    "options": [
      "在 B 所用路由表加入前往 A 網段的對等連接路由",
      "只在 B 的檔案管理器加入 A 的網址",
      "把 A 的所有主機名稱改成 B 的名稱",
      "在 A 再加一條指向 B 的相同路由"
    ],
    "correct": 0,
    "why": "來回流量各自使用所在端的路由表，回應也需要能到達對端的路徑。",
    "ref": "網上延伸 · 華為雲 VPC｜連通整個 VPC 網絡的對等連接配置示例",
    "source": "https://support.huaweicloud.com/usermanual-vpc/vpc_peering_0009.html",
    "concept": "雲端運算",
    "tag": "網上延伸",
    "id": "CLD-054",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "感測器匯出檔第一列是「班別;溫度」，之後每列用分號分隔兩欄。Spark 把整行讀成一欄，還把欄名當成資料。哪組設定能同時修正？",
    "options": [
      "只啟用 header，維持逗號分隔",
      "指定分隔符為分號，並關閉 header",
      "指定分隔符為逗號，並關閉 header",
      "指定分隔符為分號，並啟用 header"
    ],
    "correct": 3,
    "why": "分隔符決定如何切欄，header 則指定首列作為欄名。兩個問題需要分別處理。",
    "ref": "網上延伸 · Apache Spark SQL｜CSV Files",
    "source": "https://spark.apache.org/docs/latest/sql-data-sources-csv.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-055",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "資料字典早已列明 40 個 CSV 欄位的型別。團隊每天重讀大量檔案，希望省去 Spark 為推斷型別而額外掃描資料的時間。應怎樣做？",
    "options": [
      "依資料字典明確提供 schema",
      "每次都啟用 inferSchema",
      "先將每個欄名改成數字",
      "刪去第一列所有欄名"
    ],
    "correct": 0,
    "why": "Spark 自動推斷 CSV 型別需要額外讀取資料，已有可靠 schema 時可以直接指定。",
    "ref": "網上延伸 · Apache Spark SQL｜CSV Files",
    "source": "https://spark.apache.org/docs/latest/sql-data-sources-csv.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-056",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "團隊把有數值、日期和文字欄的資料轉存，想讓 Spark 下次讀回時保留原來的欄位型別。哪種做法最直接？",
    "options": [
      "拍下資料表並保存為 JPEG",
      "寫成 Parquet，再以 Parquet 讀取",
      "把所有欄串成一行純文字",
      "只保存欄名清單"
    ],
    "correct": 1,
    "why": "Parquet 會保存 schema，Spark 可依檔案中的型別資訊還原欄位。",
    "ref": "網上延伸 · Apache Spark SQL｜Parquet Files",
    "source": "https://spark.apache.org/docs/latest/sql-data-sources-parquet.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-057",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "資料夾採用「year=2025/month=12/」的命名規則。Spark 從整張表的根目錄讀取時，通常能從這些目錄取得甚麼？",
    "options": [
      "已刪除檔案的所有內容",
      "年份和月份兩個分區欄位的值",
      "每個檔案的平均分數",
      "每個資料列的主鍵"
    ],
    "correct": 1,
    "why": "分區欄值可編入目錄名稱。讀取表根目錄時，Spark 可發現這些分區資訊。",
    "ref": "網上延伸 · Apache Spark SQL｜Parquet Files",
    "source": "https://spark.apache.org/docs/latest/sql-data-sources-parquet.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-058",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "HDFS 用戶端已查到某檔案各資料區塊的位置。讀取檔案內容時，主要向哪個角色取回實際位元組？",
    "options": [
      "排程 Map 任務的元件",
      "產生 CSV 表頭的程式",
      "持有相應區塊的 DataNode",
      "只向存放檔名的 NameNode"
    ],
    "correct": 2,
    "why": "NameNode 管理檔案和區塊位置的資料，實際區塊由 DataNode 儲存與傳送。",
    "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture",
    "source": "https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-059",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "某 HDFS 檔案的每個區塊原有三份副本，分散在三台不同主機。若其中一台失效，餘下兩台及相關服務可用，系統可怎樣恢復冗餘？",
    "options": [
      "將檔案路徑更改三次",
      "把副本目標改為零",
      "從仍可讀的副本複製區塊到可用節點",
      "請 NameNode 用區塊檔名重新算出原文"
    ],
    "correct": 2,
    "why": "仍有健康副本時可繼續提供資料，系統可安排補回副本數量。",
    "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture",
    "source": "https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-060",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "要用 MapReduce 統計每間教室一天的感測器讀數筆數。每筆輸入只代表一次讀數，Mapper 應輸出甚麼？",
    "options": [
      "教室編號作鍵，1 作值",
      "1 作鍵，教室名稱長度作值",
      "時間作鍵，整天總筆數作值",
      "溫度作鍵，全校教室數作值"
    ],
    "correct": 0,
    "why": "同一教室的 1 會按鍵聚集，Reducer 加總後即可得到各教室的筆數。",
    "ref": "網上延伸 · Apache Hadoop｜MapReduce Tutorial",
    "source": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-061",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "q": "三個 Mapper 分別讀到同一產品的交易紀錄。要讓同一產品的所有中間值在 Reduce 階段一併處理，框架依甚麼把它們匯集？",
    "options": [
      "依網頁顯示時的字體大小",
      "依 Mapper 完成工作的先後",
      "依 Mapper 輸出的產品鍵分區並分組",
      "依輸入檔案的封面顏色"
    ],
    "correct": 2,
    "why": "以相同產品識別作鍵後，框架可在 shuffle 和排序過程中把同鍵資料交給相應的 Reducer。",
    "ref": "網上延伸 · Apache Hadoop｜MapReduce Tutorial",
    "source": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html",
    "concept": "大數據",
    "tag": "網上延伸",
    "id": "CLD-062",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "用 ModelArts 標註校園交通照片，目標是圈出照片中每一輛單車。只給整張照片貼上「有單車」標籤會少了哪項監督資訊？",
    "options": [
      "上載圖片的時間",
      "影像是彩色還是灰階",
      "每輛單車所在的位置",
      "圖片檔名長度"
    ],
    "correct": 2,
    "why": "整圖分類標籤只能表示類別存在。物體偵測還要為每個目標標出區域。",
    "ref": "網上延伸 · 華為雲 ModelArts｜人工標註圖片數據",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/datalabel-modelarts_0005.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-063",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "隊伍想估算每張葉片照片中病斑佔葉面多少，病斑形狀不規則。哪份人工標註最有助訓練模型辨認病斑範圍？",
    "options": [
      "只給照片標上「有病斑」",
      "只記錄照片拍攝日期",
      "沿病斑邊界標出區域",
      "只圈出整張葉片外接矩形"
    ],
    "correct": 2,
    "why": "區域標註保留形狀及範圍，評估病斑所佔比例需要這種細緻資訊。",
    "ref": "網上延伸 · 華為雲 ModelArts｜人工標註圖片數據",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/datalabel-modelarts_0005.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-064",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "在 ModelArts 複核物體標註時，隊員發現一批「水樽」框的面積異常小。哪個做法有助找出並修正異常樣本？",
    "options": [
      "只看每位標註者完成了多少張",
      "將所有水樽框放大成整幅相片",
      "按水樽標籤篩選並依框面積排序，逐項查看",
      "直接刪去所有面積較小的原始照片"
    ],
    "correct": 2,
    "why": "依面積排序能快速定位待複核樣本，之後仍須查看原圖判斷是否畫錯。",
    "ref": "網上延伸 · 華為雲 ModelArts｜人工標註圖片數據",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/datalabel-modelarts_0005.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-065",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "在 ModelArts 工作流中，資料標註已完成，團隊還未訓練任何模型。若希望同學能拍照取得分類結果，以下次序最合理的是哪個？",
    "options": [
      "以標註資料訓練、評估模型、部署推理服務",
      "先收集模型預測，再首次訓練",
      "部署空服務、保存預測、最後標註",
      "先展示已上線截圖，再決定分類類別"
    ],
    "correct": 0,
    "why": "標註資料用來訓練，評估協助檢查模型，再部署可供使用的推理服務。",
    "ref": "網上延伸 · 華為雲 ModelArts｜ModelArts 使用流程",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/umn-standard-modelarts-0001.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-066",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "同學在校園活動中拍一張相片，須即時看到分類結果。模型可用時，應優先選哪種推理服務？",
    "options": [
      "可逐次接收請求的在線服務",
      "只把模型檔壓縮後寄給使用者",
      "每天深夜才執行一次的批量服務",
      "專供訓練資料人工標註的任務"
    ],
    "correct": 0,
    "why": "互動頁面需要在每次拍照後取得推理結果，在線服務符合該請求方式。",
    "ref": "網上延伸 · 華為雲 ModelArts｜在線服務和批量服務有甚麼區別？",
    "source": "https://support.huaweicloud.com/modelarts_faq/modelarts_05_0356.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-067",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "生態隊每晚集中分析當日兩萬張相片，早上查看報告即可。哪種部署較切合？",
    "options": [
      "只建立圖片標註工作，不運行模型",
      "把所有檔名當成預測結果輸出",
      "為整批相片安排批量推理任務",
      "規定每名同學手動逐張請求"
    ],
    "correct": 2,
    "why": "批量推理適合離線處理大量已收集資料，完成後可集中讀取結果。",
    "ref": "網上延伸 · 華為雲 ModelArts｜將模型部署為批量推理服務",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/inference-modelarts-0039.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-068",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "使用 ModelArts 批量推理處理存於 OBS 的測試集，任務要求提供輸入及輸出位置。哪個設定便於取得本次結果？",
    "options": [
      "把訓練損失圖當作所有輸入資料",
      "指定測試資料所在目錄為輸入，另設空目錄儲存輸出",
      "只提供模型名稱，省略本次測試集",
      "把輸出目錄填成不存在的本機磁碟代號"
    ],
    "correct": 1,
    "why": "批量服務須能讀取待處理資料，亦須有可寫的結果位置。分開目錄便於核對。",
    "ref": "網上延伸 · 華為雲 ModelArts｜將模型部署為批量推理服務",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/inference-modelarts-0039.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-069",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲上 AI",
    "q": "團隊寫好影像模型的訓練程式，卻還未執行訓練。若要追查分類錯誤，下一步最合理的是甚麼？",
    "options": [
      "只根據程式檔案大小判斷準確率",
      "直接把開發環境網址交給使用者當預測結果",
      "先執行訓練取得模型，用已標記的評估樣本比對預測",
      "把訓練完成時間填入每個類別的正確率"
    ],
    "correct": 2,
    "why": "能執行的開發程式和經訓練的模型是不同階段。評估須比較模型預測與樣本標籤。",
    "ref": "網上延伸 · 華為雲 ModelArts｜ModelArts 使用流程",
    "source": "https://support.huaweicloud.com/intl/zh-cn/usermanual-standard-modelarts/umn-standard-modelarts-0001.html",
    "concept": "雲上 AI",
    "tag": "網上延伸",
    "id": "CLD-070",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "source": "https://support.huaweicloud.com/bestpractice-mrs/mrs_05_0021.html",
    "ref": "網上延伸 · 華為雲 MRS 實作：用 Hive 分析圖書評分",
    "q": "你在 MRS 重做圖書評分實驗，資料檔已放入 HDFS。要以書號、評分兩欄撰寫查詢，下一步應建立甚麼？",
    "options": [
      "與資料欄位及分隔符相符的 Hive 表",
      "按讀者人數設定的彈性伸縮組",
      "每本書一個虛擬機映像",
      "以書名為名稱的 VPC"
    ],
    "correct": 0,
    "why": "HDFS 保存檔案，Hive 表描述欄位與格式，查詢引擎才能依書號彙總。",
    "concept": "大數據處理",
    "tag": "網上延伸",
    "id": "CLD-071",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "source": "https://support.huaweicloud.com/bestpractice-mrs/mrs_05_0021.html",
    "ref": "網上延伸 · 華為雲 MRS 實作：用 Hive 分析圖書評分",
    "q": "評分表每一列是一筆有效評分，同書有多列。只比較至少有 50 筆評分的書，查詢應在哪一步判斷是否達到 50 筆？",
    "options": [
      "按書號分組後，以 HAVING COUNT(*) >= 50 篩選",
      "分組前以 WHERE 評分 >= 50 篩選",
      "只讀取整份表的前 50 列",
      "先取平均分最高的 50 筆評分"
    ],
    "correct": 0,
    "why": "門檻針對每本書的評分筆數，因此要在分組後檢查每組的 COUNT。",
    "concept": "大數據處理",
    "tag": "網上延伸",
    "id": "CLD-072",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "source": "https://support.huaweicloud.com/bestpractice-mrs/mrs_05_0021.html",
    "ref": "網上延伸 · 華為雲 MRS 實作：用 Hive 分析圖書評分",
    "q": "在圖書評分實驗中，甲書有 80 筆評分、總分 344；乙書有 120 筆、總分 492。以平均分排序，哪本在前？",
    "options": [
      "乙書，平均 4.92 分",
      "兩本相同，因為都超過 50 筆",
      "甲書，平均 4.30 分",
      "乙書，因為多了 40 筆評分"
    ],
    "correct": 2,
    "why": "甲書為 344÷80＝4.30，乙書為 492÷120＝4.10。總分與平均分的排序準則不同。",
    "concept": "大數據處理",
    "tag": "網上延伸",
    "id": "CLD-073",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "大數據",
    "source": "https://support.huaweicloud.com/bestpractice-mrs/mrs_05_0021.html",
    "ref": "網上延伸 · 華為雲 MRS 實作：用 Hive 分析圖書評分",
    "q": "讀書會把三個月的評分檔放入 HDFS，準備用 Hive 查詢。哪項驗收最能發現匯入時欄位分隔設定錯誤？",
    "options": [
      "只確認 HDFS 資料夾名稱正確",
      "抽樣對照原始列與 Hive 查到的書號及評分，並核對有效列數",
      "查看集群有多少台主機",
      "核對檔案副檔名是否全為小寫"
    ],
    "correct": 1,
    "why": "分隔設定錯誤時，檔案仍可存在，但查得的欄位可能錯位或為空。",
    "concept": "大數據處理",
    "tag": "網上延伸",
    "id": "CLD-074",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "source": "https://support.huaweicloud.com/usermanual-vpc/vpc_peering_0010.html",
    "ref": "網上延伸 · 華為雲 VPC 實作：連通指定子網的對等連接",
    "q": "兩個合作單位的 VPC 各自使用 10.0.0.0/16。中心 VPC 的兩個獨立子網各只需連到其中一個單位。哪種配置能區分兩個相同目的網段？",
    "options": [
      "將兩個合作單位的路由都刪除",
      "把兩條相同目的前綴都設為同一個對等連接",
      "讓中心兩個子網共用單一預設下一跳且不設其他路由",
      "兩個中心子網各關聯一張路由表，分別指向相應對等連接"
    ],
    "correct": 3,
    "why": "封包由子網所關聯的路由表選擇路徑；分開路由表可讓相同前綴在不同來源子網指往各自的對端。",
    "concept": "雲端網絡",
    "tag": "網上延伸",
    "id": "CLD-075",
    "tech": true,
    "track": "cloud"
  },
  {
    "topic": "雲端運算",
    "source": "https://support.huaweicloud.com/usermanual-vpc/vpc_peering_0010.html",
    "ref": "網上延伸 · 華為雲 VPC 實作：連通指定子網的對等連接",
    "q": "某合作 VPC 的位址範圍是 10.8.0.0/16，但實驗只要求連通其中的 10.8.12.0/24 子網。中心端應為對等連接設定哪個目的前綴，才符合指定路由範圍？",
    "options": [
      "10.8.0.0/16",
      "中心端自己的子網前綴",
      "10.8.12.0/24",
      "0.0.0.0/0"
    ],
    "correct": 2,
    "why": "以對端指定子網作目的前綴，可使這條路由只匹配要求的範圍；實際通訊亦需相應回程路由及安全規則。",
    "concept": "雲端網絡",
    "tag": "網上延伸",
    "id": "CLD-076",
    "tech": true,
    "track": "cloud"
  },
{"topic": "雲端運算", "q": "一家出版社只接受來自指定公網 IP 的資料同步請求。校方的五台私網 ECS 都要向它發送資料，希望出版社只需記錄一個地址。應採用哪種配置？", "options": ["為出版社網域新增五個 MX 記錄", "用公網 NAT 的 SNAT 讓五台主機共用一個 EIP", "用 DNAT 將出版社員工的流量引往校方五台主機", "給每台主機分配不同 EIP"], "correct": 1, "why": "SNAT 可把多台私網主機的對外來源地址轉成共用 EIP，對方因此只需辨認一個公網來源。", "ref": "網上延伸 · 華為雲 NAT Gateway｜Functions", "source": "https://support.huaweicloud.com/intl/en-us/productdesc-natgateway/nat_security_0001.html", "id": "CLD-077", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "校方已有公網 NAT 和 EIP。外部感測站要連到該 EIP 的指定 TCP 埠，由一台私網收集器在另一個埠接收。應在哪裡設定這項對應？", "options": ["在公網 NAT 建立只匹配出站來源的 SNAT 規則", "在公網 NAT 建立指定協定與埠的 DNAT 規則", "只在安全組允許指定埠，但不建立地址轉換", "在路由表僅新增目的網段，將不同埠視作同一路由"], "correct": 1, "why": "DNAT 可按公網埠及協定，把外來請求轉送至指定私網主機與服務埠。", "ref": "網上延伸 · 華為雲 NAT Gateway｜Functions", "source": "https://support.huaweicloud.com/intl/en-us/productdesc-natgateway/nat_security_0001.html", "id": "CLD-078", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "內部資料庫必須使用指定的 IPv6 位址。團隊已在華為雲私人 DNS 區域建立名稱，應加入哪類記錄，讓名稱直接指向該位址？", "options": ["A", "AAAA", "CNAME", "MX"], "correct": 1, "why": "AAAA 的值是 IPv6 位址。A 用於 IPv4，CNAME 指向另一個名稱，MX 指定郵件伺服器。", "ref": "網上延伸 · 華為雲 DNS｜Record Set Types and Configuration Rules（Private DNS）", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-dns/dns_usermanual_2511.html", "id": "CLD-079", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "內部服務的正式名稱為 api-v2.school.example，老師的舊程式仍查詢 api.school.example。團隊想讓舊名稱跟隨正式名稱日後的地址變動。應為舊名稱新增甚麼？", "options": ["指向正式名稱的 CNAME", "填上目前 IPv6 位址的 AAAA 記錄", "填上目前 IPv4 位址的 A 記錄", "以正式名稱作說明的 TXT 記錄"], "correct": 0, "why": "CNAME 讓別名跟隨另一個名稱解析。直接抄寫位址會留下需要另外維護的副本。", "ref": "網上延伸 · 華為雲 DNS｜Record Set Types and Configuration Rules（Private DNS）", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-dns/dns_usermanual_2511.html", "id": "CLD-080", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "私人 DNS 區域中已有 *.lab.example 的 A 記錄指向甲主機，另為 show.lab.example 建立同類型的明確記錄指向乙主機。查詢 show.lab.example 預期得到哪台？", "options": ["不回應，因同一區域不能使用萬用字元", "乙，因完整名稱匹配優先", "甲乙均分，因記錄類型相同", "甲，因萬用字元可匹配更多名稱"], "correct": 1, "why": "同類型的完整名稱記錄優先於萬用字元記錄，這樣可以為個別服務設定例外。", "ref": "網上延伸 · 華為雲 DNS｜Record Set Types and Configuration Rules（Private DNS）", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-dns/dns_usermanual_2511.html", "id": "CLD-081", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "校方下星期要切換伺服器，計劃縮短 DNS 記錄的 TTL。要讓舊位址的快取在切換時較快消退，應怎樣安排？", "options": ["把 TTL 調高，讓解析器更頻繁查詢新位址", "維持 DNS TTL，只縮短網頁內容的快取期限", "先切換位址，之後才調低 TTL 並假定所有舊快取即時失效", "預先調低 TTL，等原快取期限過後才切換位址"], "correct": 3, "why": "解析器可按先前取得的 TTL 留存舊值。提前調低並等待可縮短切換後仍沿用舊位址的時間。", "ref": "網上延伸 · 華為雲 DNS｜Record Set Types and Configuration Rules（Private DNS）", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-dns/dns_usermanual_2511.html", "id": "CLD-082", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "服務的兩台副本都放在同一可用區，校方希望單一可用區出現供電故障時仍可提供服務。哪個部署調整最切合？", "options": ["兩台主機留在同一可用區，分別建立兩個子網", "在同一台大型主機內增加應用程序副本", "在同一可用區的兩台主機分別安裝不同作業系統", "在同一區域的不同可用區部署可接管流量的副本"], "correct": 3, "why": "不同可用區的供電等基礎設施相互隔離。副本還需要能接管流量，才有助應對單一可用區故障。", "ref": "網上延伸 · 華為雲 Huawei Cloud｜What Is a Region", "source": "https://support.huaweicloud.com/intl/en-us/what-is/region.html", "id": "CLD-083", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "幾個候選區域都提供所需雲服務，也符合資料存放要求。若互動教材主要供澳門學生使用，希望減少網絡延遲，下一步應怎樣選？", "options": ["只以 ECS 每小時價格排列區域", "優先測試與學生接近的區域，實測往返延遲", "只看測試人員在雲端主機之間量得的延遲", "選可用區數量最多的區域，直接視為網絡延遲最低"], "correct": 1, "why": "區域位置會影響用戶的網絡路徑。先縮小地理範圍，再從實際使用地量測較可靠。", "ref": "網上延伸 · 華為雲 Huawei Cloud｜What Is a Region", "source": "https://support.huaweicloud.com/intl/en-us/what-is/region.html", "id": "CLD-084", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "SMS 還在持續同步。團隊想先開機試跑雲端應用，又要保留正式目標主機的同步狀態。應怎樣安排演練？", "options": ["把雲端控制台截圖當作啟動測試", "立即啟動正式目標主機，假定同步不受影響", "複製目標主機，在複本驗證服務", "在來源主機刪除應用後才測試"], "correct": 2, "why": "SMS 支援先複製目標作服務測試。正式啟動目標會中斷原先的持續同步。", "ref": "網上延伸 · 華為雲 SMS｜Launching the Target Server", "source": "https://support.huaweicloud.com/intl/en-us/qs-sms/sms3_02_0011.html", "id": "CLD-085", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "遷移演練後正式目標已啟動，舊主機又接收了幾筆新資料。團隊已確認以舊主機為準，且沒有目標端新增資料要保留。切換前應如何補上差異？", "options": ["在 SMS 發起增量同步並核對完成狀態", "把新資料只寫進操作手冊", "假設啟動目標後仍會自動持續同步", "建立 DNS 別名取代資料傳送"], "correct": 0, "why": "目標啟動後持續同步會中斷，SMS 可再按 Sync 同步其後的新增或變更資料。", "ref": "網上延伸 · 華為雲 SMS｜Launching the Target Server", "source": "https://support.huaweicloud.com/intl/en-us/qs-sms/sms3_02_0011.html", "id": "CLD-086", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "舊 OBS 桶存有多屆作品，本次 OMS 任務只要遷移鍵名以 expo/2025/ 開頭的物件。哪項設定最直接？", "options": ["選取整個桶，僅將目的地目錄命名為 2025", "把 expo/2025/ 設為遷移前綴", "設定遷移速度上限，期待它選出該年度的物件", "僅將 2025 寫進任務描述"], "correct": 1, "why": "遷移前綴按物件鍵名選取資料，包含目錄層級的前綴可縮小遷移範圍。", "ref": "網上延伸 · 華為雲 OMS｜Creating a Migration Task", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-oms/topic_0000001089828284.html", "id": "CLD-087", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "隊伍以已封存的物件清單檔指定 OMS 的遷移範圍，服務目前無法讀取清單內容。應先處理哪一項？", "options": ["先還原封存清單，確認其內容可讀", "先移除清單內所有鍵名", "把清單物件改成另一種副檔名而不還原", "把目標桶改名成與清單相同"], "correct": 0, "why": "遷移服務要先讀取名單，封存狀態的清單必須按來源規則完成還原才能讀取。", "ref": "網上延伸 · 華為雲 OMS｜Creating a Migration Task", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-oms/topic_0000001089828284.html", "id": "CLD-088", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "管理員的 OMS 任務選了按前綴遷移，卻將所有物件名稱及前綴留空。他只想複製某一個資料夾，提交前應如何處理？", "options": ["保持留空，代表沒有物件會被選中", "將任務備註改成資料夾名稱", "只為目標桶加入資料夾標籤", "填入目標資料夾對應的來源前綴，核對匹配範圍"], "correct": 3, "why": "在這個選取模式下，未指定名稱或前綴會遷移整個來源桶，而任務備註不會限制選取範圍。", "ref": "網上延伸 · 華為雲 OMS｜Creating a Migration Task", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-oms/topic_0000001089828284.html", "id": "CLD-089", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "某區域發生長時間中斷時，校方仍要能在另一區域取得備份。具備跨區複製能力的 CBR 儲存庫應怎樣安排？", "options": ["只增加同一區域的每日備份次數", "設定複製策略，將備份複製至指定目的區域的儲存庫", "把備份複製到同一區域另一個目錄", "只在來源儲存庫延長備份保留期"], "correct": 1, "why": "跨區複製將備份放到另一個區域，異地存放才可隔開單一區域中斷的影響。", "ref": "網上延伸 · 華為雲 CBR｜Creating a Replication Policy", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cbr/cbr_03_0026.html", "id": "CLD-090", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "每日備份目前只保留最近七天，校務部卻要求可找回三星期前的資料。就這項差距，應調整備份策略哪一部分？", "options": ["維持保留七天，改為每日執行兩次", "只把備份告警改為立即通知", "延長保留期限或增加足以涵蓋三週的保留份數", "只把每天的執行時間提前至凌晨"], "correct": 2, "why": "執行頻率決定恢復點的間距，保留規則則決定舊恢復點仍可使用多久。", "ref": "網上延伸 · 華為雲 CBR｜Creating a Backup Policy", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cbr/cbr_03_0025.html", "id": "CLD-091", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "管理員已建立自動備份策略，內容和時間均正確；但新建的 CBR 儲存庫尚未關聯任何策略。應怎樣令指定資源依計劃備份？", "options": ["只在資源加上與策略同名的標籤", "只將策略的執行時間改為每小時一次", "將策略套用到已綁定所需資源的儲存庫", "只在策略描述列出主機名稱"], "correct": 2, "why": "策略定義何時執行；把它套用到相應儲存庫，才會對該庫保護的資源生效。", "ref": "網上延伸 · 華為雲 CBR｜Applying a Policy to a Vault", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cbr/cbr_03_0029.html", "id": "CLD-092", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "一個 CCE 前端有四個相同副本，每個請求所需狀態均在外部資料庫。新版本要逐批更新，任意健康副本皆可接替舊副本。應使用哪種工作負載？", "options": ["StatefulSet", "CronJob", "Deployment", "DaemonSet"], "correct": 2, "why": "Deployment 管理可互換的無狀態副本，並提供部署更新機制，適合此類前端。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-093", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "分散式資料服務要求每個副本保有固定身份，重新排程後能接回自己的持久資料。CCE 中最適合用哪種工作負載描述這個需求？", "options": ["一次性 Job", "CronJob", "Deployment 配臨時目錄", "StatefulSet"], "correct": 3, "why": "StatefulSet 為副本保留穩定識別，可為各副本配對自己的持久儲存。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-094", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "CCE 每新增一個符合條件的節點，就需要有一個日誌收集 Pod 在該節點工作。固定副本數會在新增節點後漏收，應改用甚麼？", "options": ["只負責內網定址的 Service", "只執行一次的 Job", "指定日期執行的 CronJob", "DaemonSet"], "correct": 3, "why": "DaemonSet 按符合條件的節點配置 Pod，節點數改變時會跟着維護覆蓋範圍。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-095", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "資料轉檔只需成功跑完一次，成功退出後毋須保持程序在線。若交給 CCE 管理，應選哪類資源？", "options": ["DaemonSet", "Job", "Deployment", "持續運行的 StatefulSet"], "correct": 1, "why": "Job 適合執行至完成的任務；維持長駐副本的資源與此任務的生命週期不同。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-096", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "團隊每天凌晨兩點都要在 CCE 啟動一個獨立的匯總任務，每次完成後留下該次結果。哪個設計最自然？", "options": ["每增加一個節點便透過 DaemonSet 產生一份報告", "用普通 Job 執行一次後等待它自動每天重建", "每收到一個網頁請求便由 Ingress 啟動工作", "用 CronJob 定期建立 Job"], "correct": 3, "why": "CronJob 的時間表可定期建立 Job，讓每批任務各自執行至完成。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-097", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "某個 CCE 容器仍然健康，但因載入新索引而暫時不能回答查詢。希望這段時間不分配服務流量，卻保留程序繼續載入，應讓哪個探針反映情況？", "options": ["只在首次啟動時使用的 startup probe", "就緒探針 readiness probe", "節點磁碟容量告警", "存活探針 liveness probe"], "correct": 1, "why": "就緒探針控制容器是否準備接收服務流量。載入索引期間可標示未就緒，無須因此重啟程序。", "ref": "網上延伸 · 華為雲 CCE｜Configuring Container Health Check", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0112.html", "id": "CLD-098", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "影像服務在 CCE 首次啟動需花數分鐘讀取模型，現有存活檢查太早執行，導致容器反覆重啟。希望保留運行期間的故障偵測，應怎樣改？", "options": ["將模型檔名改成較短的名稱", "加入啟動探針，為初始化預留合適的檢查時間", "將就緒及存活檢查永久停用", "把容器直接標成永遠健康"], "correct": 1, "why": "啟動探針可讓容器先完成初始化，之後才進入正常的存活與就緒判定階段。", "ref": "網上延伸 · 華為雲 CCE｜Configuring Container Health Check", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0112.html", "id": "CLD-099", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "一個 CCE 服務程序會死鎖，只有重啟容器才能恢復。若希望平台在連續檢查失敗後自動重啟對應容器，哪項設定最直接？", "options": ["把 Docker 映像重新命名", "只在 Service 改用另一個名稱", "只加入就緒探針，期待它重啟程序", "使用能偵測死鎖的存活探針"], "correct": 3, "why": "存活探針持續失敗可觸發容器重啟；就緒探針著重控制是否接收流量。", "ref": "網上延伸 · 華為雲 CCE｜Configuring Container Health Check", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0112.html", "id": "CLD-100", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "叢集內的排程服務要穩定呼叫一組經常重建的 Pod，使用者無須直接從叢集外連入。哪個介面較合適？", "options": ["提供 ClusterIP Service，由它指向相符的 Pod", "把某次重建後分配的 Pod IP 固定寫進所有客戶端", "為每個內部 Pod 對外公開獨立地址", "把容器映像名稱當成內部網址"], "correct": 0, "why": "Service 提供穩定的叢集內存取端點，後端 Pod 更替時，呼叫端可沿用同一服務位址。", "ref": "網上延伸 · 華為雲 CCE｜Service Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0249.html", "id": "CLD-101", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "學生想用同一個網站網域，讓 /tickets 送往票務服務，/map 送往地圖服務。哪項 CCE 資源最適合表達這兩條 HTTP 轉發規則？", "options": ["Pod 的存活探針", "兩個後端共用的持久卷", "將兩個網域別名都指向同一個 IP", "Ingress 的路徑規則"], "correct": 3, "why": "Ingress 可按 HTTP 主機名或路徑選擇後端 Service；單靠名稱解析分不出同網域下的兩個路徑。", "ref": "網上延伸 · 華為雲 CCE｜Ingress Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0094.html", "id": "CLD-102", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "CCE 應用需要資料庫密碼，多個團隊會讀取用於版本管理的容器映像。哪個交付方式較適合將憑證與映像分開？", "options": ["將密碼放進公開的程式說明檔", "把密碼直接寫入共用映像的啟動腳本", "用有適當存取限制的 Secret 向指定工作負載提供憑證", "把密碼當作映像版本標籤"], "correct": 2, "why": "Secret 可獨立管理敏感設定並提供給所需工作負載。還需按角色限制讀取權限。", "ref": "網上延伸 · 華為雲 CCE｜Using a Secret", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0016.html", "id": "CLD-103", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "測試及正式環境使用同一份程式映像，只有非敏感的顯示語言及 API 位址不同。應以哪種 CCE 設定管理兩套值？", "options": ["為各環境提供 ConfigMap，讓工作負載讀取相應配置", "將這些值配置為 Pod 的資源限制", "維持每個環境各自修改及重建容器映像", "以服務註冊中心的實例心跳傳送設定"], "correct": 0, "why": "ConfigMap 可保存非敏感配置並供容器使用，部署環境可各自提供合適的值。", "ref": "網上延伸 · 華為雲 CCE Autopilot｜Using a ConfigMap", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce-autopilot/cce_11_0015.html", "id": "CLD-104", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "Pod 被排程到另一個節點後，原本寫在容器可寫層的作品檔消失。若要求資料跟隨應用跨 Pod 重建保存，應如何設計？", "options": ["透過 PVC 掛載合適的持久儲存卷", "把容器名稱改成與舊 Pod 相同", "只把檔案移到容器內另一個臨時目錄", "只增加同一容器的記憶體限制"], "correct": 0, "why": "持久卷的生命週期可獨立於個別 Pod。應用要把需保存的資料寫入已掛載的持久路徑。", "ref": "網上延伸 · 華為雲 CCE｜Storage Basics", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0378.html", "id": "CLD-105", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "付款微服務重建後 IP 變了，購票服務仍使用程式內寫死的舊位址。若採用華為雲 CSE，怎樣從設計上避免每次改程式？", "options": ["將兩個服務各設在不同可用區就停止定址", "讓付款實例註冊，購票服務按服務名稱發現可用實例", "以發布說明文件傳遞每次新 IP", "把舊 IP 放進容器映像版本號"], "correct": 1, "why": "註冊中心保留實例地址。消費者可按服務識別查詢可用提供者，無須依賴固定 IP。", "ref": "網上延伸 · 華為雲 CSE｜Scenarios（Microservice Registry and Discovery）", "source": "https://support.huaweicloud.com/intl/en-us/productdesc-cse/cse_productdesc_0002.html", "id": "CLD-106", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "CSE 註冊中心一段時間都收不到某服務實例的心跳。為何可用實例清單需要反映這種狀態？", "options": ["避免服務消費者繼續將新請求送去可能已離線的實例", "用心跳載荷代替實際服務請求", "把最近一次成功註冊永久視為目前仍在線", "停止其他健康實例的註冊直到失聯實例返回"], "correct": 0, "why": "心跳提供存活訊號，逾時實例可被標記異常或移出可用清單，減少向失效位址呼叫。", "ref": "網上延伸 · 華為雲 CSE｜Scenarios（Microservice Registry and Discovery）", "source": "https://support.huaweicloud.com/intl/en-us/productdesc-cse/cse_productdesc_0002.html", "id": "CLD-107", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "微服務實例在 CSE 已正常註冊，但測試與正式環境要使用不同的業務開關值。應由哪項能力集中維護這類設定？", "options": ["配置管理", "服務發現的 IP 清單", "容器映像倉庫的容量統計", "實例心跳"], "correct": 0, "why": "ServiceComb 引擎將配置管理與註冊發現分工，功能開關屬應用設定。", "ref": "網上延伸 · 華為雲 CSE｜ServiceComb Engine Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cse/cse_03_0049.html", "id": "CLD-108", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "雲監控中可見 ECS 基礎指標，主機內部的作業系統指標卻尚未出現。在系統受支援且已授權的前提下，應先核對甚麼？", "options": ["是否必須先把 ECS 移到另一可用區", "是否只要把告警門檻調低就能補齊未收集指標", "主機是否已安裝並正確運行 Cloud Eye Agent", "是否只需延長基礎監控圖的查看時間範圍"], "correct": 2, "why": "基礎監控可由雲端提供；作業系統層指標則由主機內的 Agent 收集。", "ref": "網上延伸 · 華為雲 Cloud Eye｜Viewing OS Metrics", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ces/ces_04_0123.html", "id": "CLD-109", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "警報策略要求平均 CPU 使用率連續三個監控週期超過 80%。目前依次記錄 85%、79%、86%。第三期結束時，為何尚未符合條件？", "options": ["超過門檻的資料點數必須為偶數", "三個週期的平均值沒有超過 80%", "告警只能在 CPU 達到 100% 才生效", "中間一期低於門檻，打斷了連續計數"], "correct": 3, "why": "規則要求每一期均達標且連續三期。第二期使前後兩次超標無法合成連續三期。", "ref": "網上延伸 · 華為雲 Cloud Eye｜Configuring an Alarm Policy", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ces/ces_01_0225.html", "id": "CLD-110", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "值班同學要發現短時間內的 CPU 峰值，一分鐘的資料點偶爾衝高又回落。若雲監控指標提供相應統計，哪種週期匯總最能顯示該次峰值？", "options": ["僅看週期平均值", "週期最小值", "只看週期第一筆數值", "週期最大值"], "correct": 3, "why": "最大值會保留該週期內最高的採樣值。平均值可能將短暫尖峰攤平。", "ref": "網上延伸 · 華為雲 Cloud Eye｜Configuring an Alarm Policy", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ces/ces_01_0225.html", "id": "CLD-111", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "一筆日誌的 message 和 user 欄位都可能出現「guest」。老師只想找出 user 欄位恰好為 guest 的記錄。LTS 應用哪種查詢設計？", "options": ["為 user 建立欄位索引，按欄名及值查詢", "只在全文搜尋 guest 就視作等價", "只按日誌長度排序", "只檢查來源主機名稱"], "correct": 0, "why": "欄位索引可限定要比對的欄名，避免只在 message 提到 guest 的記錄混入。", "ref": "網上延伸 · 華為雲 LTS｜Configuring Log Indexing", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-lts/lts_07_0078.html", "id": "CLD-112", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "團隊用 LTS 搜尋應用訊息內出現的某個錯誤詞，事前不知道位於哪個一般訊息欄位，也不要求指定欄位。應考慮哪項索引？", "options": ["只為資源 ID 建立精確比對規則", "只索引一個已知不含訊息的班別欄位", "全文索引", "只啟用網絡延遲指標"], "correct": 2, "why": "全文索引可將一般日誌的內容分詞供搜尋，適合按關鍵字尋找相關記錄。", "ref": "網上延伸 · 華為雲 LTS｜Configuring Log Indexing", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-lts/lts_07_0078.html", "id": "CLD-113", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "電腦室想讓一批新 ECS 使用相同作業系統與已安裝的工具，原主機的資料磁碟存有不應複製的學生檔案。建立新主機的範本應優先選哪種映像？", "options": ["未預裝校方工具的通用公開映像", "僅包含學生資料磁碟的映像", "包含所有磁碟的整機映像", "僅包含系統磁碟的私有映像"], "correct": 3, "why": "系統磁碟映像可保留已裝在系統盤的軟件，且不納入獨立資料盤內容。", "ref": "網上延伸 · 華為雲 IMS｜Overview of Creating a Private Image", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ims/en-us_topic_0013901628.html", "id": "CLD-114", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "研究室想一次重建整套舊系統，包含系統盤上的應用和資料盤上的字典資料。已確認全部內容均可複製。哪種 IMS 私有映像最符合範圍？", "options": ["整機映像", "只含字典的資料磁碟映像", "未安裝應用的公開系統映像", "只含作業系統及應用的系統磁碟映像"], "correct": 0, "why": "整機映像涵蓋 ECS 的系統盤及資料盤，適合共同重建作業系統、應用與服務資料。", "ref": "網上延伸 · 華為雲 IMS｜Overview of Creating a Private Image", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ims/en-us_topic_0013901628.html", "id": "CLD-115", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "學校手上已有合規格式的外部系統映像檔，希望今後可重複從它建立 ECS。應如何把它納入華為雲映像服務？", "options": ["只將檔案副檔名改成 ECS", "把檔案放入網站下載區後直接選作公開映像", "透過 IMS 匯入檔案並註冊為私有映像", "從現有 ECS 移除資料盤以觸發映像註冊"], "correct": 2, "why": "IMS 可將符合條件的外部映像檔註冊為可供部署的私有映像。", "ref": "網上延伸 · 華為雲 IMS｜Overview of Creating a Private Image", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-ims/en-us_topic_0013901628.html", "id": "CLD-116", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "在控制台為 Linux ECS 的 EVS 資料盤增加容量後，系統已看見較大的磁碟，但原有檔案系統回報的可用空間完全不變。下一步應檢查甚麼？", "options": ["是否已按磁碟布局擴展相應分區及檔案系統", "是否要再擴充一塊同等容量的新磁碟才會生效", "是否僅需把掛載路徑改名就能使用新增容量", "是否須重新建立原資料盤的全部檔案才可使用新增空間"], "correct": 0, "why": "雲端磁碟擴容和主機內可用空間是兩個層次，後者需按分區與檔案系統的實際布局完成擴展。", "ref": "網上延伸 · 華為雲 EVS｜Extending Disk Partitions and File Systems (Linux)", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-evs/evs_01_0109.html", "id": "CLD-117", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "舊 EVS 資料盤完成遷移後便會釋放，但資料需要保留一個月以備查詢。依華為雲 CBR 與 EVS 的回收規則，釋放前應採用哪個方案？", "options": ["只保留依附原磁碟的 EVS 快照", "建立並核對可用的 CBR 備份，設定足夠保留期", "只記錄磁碟已用容量", "只保留磁碟在控制台的名稱"], "correct": 1, "why": "刪除原磁碟會連帶清除該盤的快照；CBR 備份可獨立保留並用於恢復。", "ref": "網上延伸 · 華為雲 CBR｜What Are the Differences Between Backups and Snapshots?", "source": "https://support.huaweicloud.com/intl/en-us/cbr_faq/cbr_06_0005.html", "id": "CLD-118", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "已啟用版本控制的 OBS 桶中，隊員刪去某物件後，一般讀取已找不到它，但帳單顯示用量下降不多。最應檢查甚麼？", "options": ["是否因刪除標記本身保存了多份完整檔案", "是否因所有物件都自動複製到同名資料盤", "是否仍保有佔用容量的歷史物件版本", "是否要為每個歷史版本建立一個 DNS 記錄"], "correct": 2, "why": "一般刪除會留下刪除標記。原物件可能作為歷史版本保留，而這些版本仍佔用儲存。", "ref": "網上延伸 · 華為雲 OBS｜Why Does the Storage Usage Not Decrease After Versioning Is Enabled and Objects Are Deleted Using Lifecycle Rules?", "source": "https://support.huaweicloud.com/intl/en-us/obs_faq/obs_faq_101605.html", "id": "CLD-119", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "一張海報被同名新版覆寫，桶在覆寫前已啟用 OBS 版本控制。設計師要下載舊圖核對顏色，應怎樣做？", "options": ["查看該物件的版本列表，依版本識別取回舊版", "只反覆下載目前版本直至出現舊圖", "把目前物件改名後假定內容會倒回去", "從桶的總物件數推算原圖"], "correct": 0, "why": "版本控制可保留相同物件鍵下的不同版本；指定舊版本即可還原查看當時內容。", "ref": "網上延伸 · 華為雲 OBS｜Versioning Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-obs/en-us_topic_0045829098.html", "id": "CLD-120", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "公開講座錄影在頭一個月經常被觀看，其後很少存取，但學校須保留一年且能接受調閱等待。哪種 OBS 生命週期動作合適？", "options": ["只更改物件鍵的前綴，假設會自動更改儲存類別", "停用所有生命週期規則並一直保留在高頻儲存", "一個月後將錄影設為到期刪除", "符合指定存放時間後轉為適用的歸檔類別"], "correct": 3, "why": "儲存類別轉換讓少存取資料保留較長時間。到期刪除則無法滿足保留一年這個條件。", "ref": "網上延伸 · 華為雲 OBS｜Lifecycle Management Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-obs/obs_03_0335.html", "id": "CLD-121", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "學生多次中斷大檔案的分段上傳，桶內留下未合併的片段。已設一般物件到期規則，這些片段仍未清走。應設定哪種措施？", "options": ["把所有完整物件轉成低頻儲存", "配置清理逾時未完成分段上傳的規則", "只刪除桶的顯示名稱", "只縮短已完成物件的到期日"], "correct": 1, "why": "未合併的分段上傳片段有獨立的清理機制，一般物件到期動作不會直接清除它們。", "ref": "網上延伸 · 華為雲 OBS｜Lifecycle Management Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-obs/obs_03_0335.html", "id": "CLD-122", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "容器團隊想讓運算節點從 SWR 拉取映像時走同區域私有網絡，並已具備倉庫讀取權限。哪項布局首先符合需求？", "options": ["將映像標籤改成 private 就視為已建立連線", "僅將節點的作業系統語言和倉庫保持一致", "讓節點和映像倉庫位於可透過私網存取的同一區域", "任選最遠區域的倉庫並假定同名倉庫自動可達"], "correct": 2, "why": "同區域的節點可透過私網存取 SWR，區域與網絡可達性均與映像名稱分開考慮。", "ref": "網上延伸 · 華為雲 SWR｜Image Pull", "source": "https://support.huaweicloud.com/intl/en-us/swr_faq/swr_faq_2005.html", "id": "CLD-123", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "工程人員已從 SWR 拉取授權使用的映像，希望將這個本機映像另存成可攜式 TAR 檔，供隔離測試環境使用。哪項操作符合用途？", "options": ["將容器運行日誌的副檔名改為 TAR", "再執行一次 docker pull 就會自動得到指定 TAR 檔", "只抄下倉庫的域名存成 TAR", "使用容器引擎的映像儲存功能，例如 docker save"], "correct": 3, "why": "拉取會把映像存進本機容器引擎，另存可攜式 TAR 檔需要匯出映像。", "ref": "網上延伸 · 華為雲 SWR｜Image Pull", "source": "https://support.huaweicloud.com/intl/en-us/swr_faq/swr_faq_2005.html", "id": "CLD-124", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "校內郵件系統準備改由新的收件伺服器處理來信，網域和網站 IP 均沿用舊值。私人 DNS 內應更新哪類記錄來指定收件主機？", "options": ["一般用途的 TXT", "A", "MX", "CNAME"], "correct": 2, "why": "MX 指定網域的郵件交換主機，可獨立於網站使用的 A 或 AAAA 記錄。", "ref": "網上延伸 · 華為雲 DNS｜Record Set Types and Configuration Rules（Private DNS）", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-dns/dns_usermanual_2511.html", "id": "CLD-125", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "一個服務由主程序容器和輔助容器組成，兩者需在同一節點一起排程，並共用網絡命名空間。CCE 中哪種設計最直接？", "options": ["把兩個容器放在同一 Pod", "把兩個 Pod 的名稱設為相同", "將兩個容器分屬不同叢集", "只為它們設定同一個公開網域"], "correct": 0, "why": "Pod 是 Kubernetes 的排程單位，可容納互相配合的多個容器並共用網絡及所掛載的卷。", "ref": "網上延伸 · 華為雲 CCE｜Workload Overview", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-cce/cce_10_0006.html", "id": "CLD-126", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "團隊要演練恢復舊資料，現役 EVS 磁碟仍在營運，演練不得覆蓋其中的新資料。已有可用的 CBR 雲硬碟備份，應怎樣驗證？", "options": ["將備份直接還原到現役磁碟後才比較", "把現役磁碟當下的狀態建立快照，僅檢查該快照", "只比較備份與現役磁碟的容量，視作完成資料恢復", "從備份建立新磁碟，掛到測試環境檢查"], "correct": 3, "why": "CBR 可用備份建立新的磁碟，令演練用的恢復點與仍在寫入的現役資料分開。", "ref": "網上延伸 · 華為雲 CBR｜What Are the Differences Between Backups and Snapshots?", "source": "https://support.huaweicloud.com/intl/en-us/cbr_faq/cbr_06_0005.html", "id": "CLD-127", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲端運算", "q": "LTS 的應用訊息可以按全文搜尋，但自訂標籤 team 的值找不到，團隊需要明確查詢 team=robotics。哪項操作有針對性？", "options": ["把所有訊息的時間範圍改為一分鐘", "為自訂標籤 team 增加對應欄位索引", "只反覆啟用同一全文索引", "只更改日誌流的顯示名稱"], "correct": 1, "why": "自訂標籤不會自動納入全文索引；建立對應欄位索引後即可用標籤名與值查找。", "ref": "網上延伸 · 華為雲 LTS｜Configuring Log Indexing", "source": "https://support.huaweicloud.com/intl/en-us/usermanual-lts/lts_07_0078.html", "id": "CLD-128", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "展覽完結當晚要額外運行一批報表。資料量穩定，瓶頸是運算資源，翌日便回復正常。MRS 應優先擴充哪類節點？", "options": ["暫增 Task 節點", "增加 HDFS 副本數", "放大每份報表檔案", "增加管理控制台數量"], "correct": 0, "why": "Task 節點提供運算資源而不承擔持久資料儲存，適合短期運算高峰。", "ref": "網上延伸 · 華為雲 MRS｜Creating Task Nodes", "source": "https://support.huaweicloud.com/intl/en-us/productdesc-mrs/mrs_08_0023.html", "id": "CLD-129", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "管理員準備將有 DataNode 的 Core 節點從 MRS 叢集縮減。相對於純運算節點，哪一步尤為重要？", "options": ["把所有 Hive 表改名", "刪掉 HDFS 的目錄索引", "確認節點上的資料已遷到其他節點", "先把整個叢集的副本數減至一份"], "correct": 2, "why": "Core 節點可能承載持久資料。縮減前須讓資料妥善遷移，才能維持其可用性。", "ref": "網上延伸 · 華為雲 MRS｜Scaling In an MRS Cluster", "source": "https://support.huaweicloud.com/eu/de-de/usermanual-mrs/mrs_01_0060.html", "id": "CLD-130", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "某 YARN 應用已啟動，要為下一批任務申請運算容器。由哪個角色代表這個應用協調資源？", "options": ["Hive Metastore", "ApplicationMaster", "HBase RegionServer", "HDFS DataNode"], "correct": 1, "why": "ApplicationMaster 代表單一應用向 ResourceManager 協商資源，再聯繫各節點啟動任務。", "ref": "網上延伸 · Apache Hadoop｜Writing YARN Applications", "source": "https://hadoop.apache.org/docs/current/hadoop-yarn/hadoop-yarn-site/WritingYarnApplications.html", "id": "CLD-131", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "叢集要掃描數 TB 歷史檔案，只輸出一個小型摘要。若已有合適的可用節點，哪種排程能降低網絡搬運量？", "options": ["儘量把計算排在存有相關區塊的節點附近", "把所有檔案先下載到管理員電腦", "把相同區塊同時傳給全部節點再計算", "每處理一行便移動一次整份檔案"], "correct": 0, "why": "資料本地性讓運算靠近資料來源，可減少傳送大量原始區塊的成本。", "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture", "source": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html", "id": "CLD-132", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "兩個有獨立供電的機架共同提供 HDFS 儲存。要避免單一機架斷電便失去某區塊的全部副本，哪項部署最直接？", "options": ["把所有副本放在同一機架的不同目錄", "在客戶端多保存幾份區塊名稱", "讓該區塊的副本分佈於不同機架", "為同一副本建立多個檔名"], "correct": 2, "why": "副本跨機架可隔離機架級故障；同一機架內分散主機仍共享機架供電等風險。", "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture", "source": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html", "id": "CLD-133", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "一台 DataNode 仍在服務，但用戶端讀取某區塊時發現校驗值不符。接下來怎樣才能取得可靠內容？", "options": ["採用第一份收到的內容並忽略校驗", "只向目前節點重讀檔案名稱", "把校驗值改成與錯誤內容相同", "向持有該區塊其他副本的節點重新讀取並校驗"], "correct": 3, "why": "校驗值可揭示內容受損；若另有正常副本，客戶端可改讀並進行核對。", "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture", "source": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html", "id": "CLD-134", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "某團隊打算用 HDFS 存放大量持續在任意位置改寫幾個位元組的小檔。HDFS 的典型存取模式與哪種替代需求更吻合？", "options": ["用檔案就地改寫實作高頻單筆交易", "寫入大型日誌後反覆順序掃描分析", "為每次鍵盤輸入另建一個只有一字節的檔案", "在同一檔案由多人同時改寫任意位元組"], "correct": 1, "why": "HDFS 針對大型資料集及高吞吐量串流讀取設計，通常採寫一次、讀多次的模式。", "ref": "網上延伸 · Apache Hadoop｜HDFS Architecture", "source": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html", "id": "CLD-135", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "小組在更正目錄前已建立 HDFS 快照，後來要比對更正前後的原檔。應怎樣使用這個快照？", "options": ["把快照當作持續寫入的新目錄", "從快照讀取當時版本，與目前版本比較", "直接在快照中修正舊檔並同步到現在", "把目前的檔案覆寫到快照再比對"], "correct": 1, "why": "快照提供建立當刻的唯讀檔案系統視圖，現行檔案之後仍可繼續更新。", "ref": "網上延伸 · Apache Hadoop｜HDFS Snapshots", "source": "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsSnapshots.html", "id": "CLD-136", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "新事件全以逐秒遞增的時間戳作為 HBase 列鍵的開頭。雖有多個區域，寫入卻集中到一處。哪項調整最可能分散寫入？", "options": ["把所有列鍵加上同一字首", "在列鍵前加入分布均勻的分桶值，並按桶規劃區域", "把秒數改為遞增的毫秒數", "以同一活動名稱取代所有列鍵"], "correct": 1, "why": "HBase 按列鍵排序；單調增加的前綴容易造成熱點。可分散的前綴配合區域規劃可攤分流量。", "ref": "網上延伸 · Apache HBase｜Reference Guide：Rowkey Design、Versions、Data Model", "source": "https://hbase.apache.org/book.html", "id": "CLD-137", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "氣象站在同一列鍵、欄族及欄限定符下寫入早晚兩次校正值，設定可保留兩個版本。要指定其中一次寫入，還需要哪項資訊？", "options": ["整張表的總列數", "RegionServer 的登入名稱", "該版本的時間戳", "該欄族的字母排序位置"], "correct": 2, "why": "HBase 儲存格以列、欄及版本識別，同一列與欄可有多個按時間戳區別的版本。", "ref": "網上延伸 · Apache HBase｜Reference Guide：Rowkey Design、Versions、Data Model", "source": "https://hbase.apache.org/book.html", "id": "CLD-138", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "感測器種類經常增加。團隊已為 HBase 表建立 measurements 欄族，想為部分裝置加入 humidity 指標。哪種做法符合資料模型？", "options": ["在有濕度值的列寫入 measurements:humidity", "將所有欄族全部刪除再重新定義", "先為每筆歷史記錄補填空濕度字串", "為每種新指標建立另一個叢集"], "correct": 0, "why": "欄族預先定義，族內的欄限定符可按資料需要新增；沒有該項量測的列可保持稀疏。", "ref": "網上延伸 · Apache HBase｜Reference Guide：Rowkey Design、Versions、Data Model", "source": "https://hbase.apache.org/book.html", "id": "CLD-139", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "資料核對員已知 HBase 某筆包裹資料的完整列鍵，只想取得該筆的一個欄位。哪個讀取方式最切合？", "options": ["為每筆包裹發出一次全表 Scan", "把整張表導出成多個 CSV 再搜尋", "掃描全部列後按包裹描述排序", "用 Get 指定列鍵及所需欄位"], "correct": 3, "why": "Get 針對已知列鍵讀取，再限制欄位可減少回傳無關內容。", "ref": "網上延伸 · Apache HBase｜Reference Guide：Rowkey Design、Versions、Data Model", "source": "https://hbase.apache.org/book.html", "id": "CLD-140", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "要列出每個社團與它今天的預約，沒有預約的社團也要顯示。社團表 LEFT JOIN 預約表時，「預約日期等於今天」應放在哪裏？", "options": ["在 WHERE 中要求預約編號不為空", "與社團編號的匹配條件同放在 ON 中", "在 JOIN 完成後用 WHERE 強制預約日期等於今天", "先把沒有預約編號的社團行刪除"], "correct": 1, "why": "把右表日期條件放進 ON，只限制可配對的預約。無配對的社團仍可保留，其右表欄位為 NULL。", "ref": "網上延伸 · Apache Hive｜LanguageManual Joins：Examples", "source": "https://hive.apache.org/docs/latest/language/languagemanual-joins/", "id": "CLD-141", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "名冊每名學生僅有一列，借閱表中每人可能有很多列。只想取出曾借書學生的名冊欄位，每名學生出現一次。哪種 Hive 連接最貼合？", "options": ["把兩表做無條件交叉連接", "直接 INNER JOIN 並保留所有配對列", "以借閱明細做右外連接並保留每筆借閱", "名冊對借閱表做 LEFT SEMI JOIN"], "correct": 3, "why": "半連接檢查右側是否存在匹配；同一學生有多筆借閱時，左側名冊列仍只輸出一次。", "ref": "網上延伸 · Apache Hive｜LanguageManual Joins：Examples", "source": "https://hive.apache.org/docs/latest/language/languagemanual-joins/", "id": "CLD-142", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "交易表中同一貨品有兩筆交易，價格表中該貨品有三個歷史價格。兩表只按貨品編號做 INNER JOIN，這個貨品會有幾列結果？", "options": ["6 列", "5 列", "2 列", "3 列"], "correct": 0, "why": "每筆交易都配到三個價格，因此是 2×3。若要取交易當刻價格，還需限定適用版本。", "ref": "網上延伸 · Apache Hive｜LanguageManual Joins：Examples", "source": "https://hive.apache.org/docs/latest/language/languagemanual-joins/", "id": "CLD-143", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "兩校提供圖書編號清單，既要對照兩邊都有的書，也要找出只在任一校出現的書。兩邊編號各自唯一。應選甚麼連接？", "options": ["只取左表能配到的 LEFT SEMI JOIN", "按編號 FULL OUTER JOIN", "按編號 INNER JOIN", "無條件 CROSS JOIN"], "correct": 1, "why": "全外連接保留兩邊未配對的記錄，能在同一結果中看到共有及各自獨有的書。", "ref": "網上延伸 · Apache Hive｜LanguageManual Joins：Examples", "source": "https://hive.apache.org/docs/latest/language/languagemanual-joins/", "id": "CLD-144", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "溫度表有 5 列，其中 2 列的 reading 為 NULL。COUNT(*) 與 COUNT(reading) 依序得到甚麼？", "options": ["5 和 5", "3 和 3", "5 和 3", "3 和 5"], "correct": 2, "why": "COUNT(*) 計全部資料列，COUNT(欄位) 只計該欄有非空值的列。", "ref": "網上延伸 · Apache Spark SQL｜NULL Semantics", "source": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html", "id": "CLD-145", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "報表要找出仍未填寫聯絡方式的申請。Spark SQL 應用哪個條件篩選資料庫中的 NULL？", "options": ["contact IS NULL", "contact = NULL", "contact = 'NULL'", "contact = ''"], "correct": 0, "why": "普通等號與 NULL 比較無法得到真值；IS NULL 直接測試缺失值。字串及空字串另有含義。", "ref": "網上延伸 · Apache Spark SQL｜NULL Semantics", "source": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html", "id": "CLD-146", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "將調查資料按 district 分組，三筆記錄的 district 都是 NULL。Spark SQL 的 GROUP BY 會如何處理這三筆？", "options": ["因有缺值而拒絕執行查詢", "把它們自動改成空字串後與空字串混合", "自動拆成三個匿名行政區", "放入同一個 NULL 分組"], "correct": 3, "why": "即使一般等號比較有不同的空值語義，GROUP BY 會將相同分組欄位的空值歸到同一組。", "ref": "網上延伸 · Apache Spark SQL｜NULL Semantics", "source": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html", "id": "CLD-147", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "比賽得分依次為 98、95、95、90。要求同分同名次，且下一名不跳號。DENSE_RANK 按分數由高至低產生甚麼結果？", "options": ["1、2、3、4", "1、1、2、3", "1、2、2、3", "1、2、2、4"], "correct": 2, "why": "DENSE_RANK 對相同排序值給予同名次，下一個不同分數的名次只增加一。", "ref": "網上延伸 · Apache Spark SQL｜Window Functions：Ranking、Analytic、Aggregate", "source": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-window.html", "id": "CLD-148", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "氣象表每一列是一個站點的一次讀數，各站時間不重複。要在每列附同一站上一次的讀數，該用哪種窗口設計？", "options": ["用 COUNT(*) 把每個站點縮成一列", "先按讀數大小排序再取全表第一列", "用當天所有站點的 MAX(reading)", "LAG(reading) 並按站點分區、時間升序排列"], "correct": 3, "why": "分區防止取到別站資料；依時間排序後，LAG 可參照同一分區的上一列。", "ref": "網上延伸 · Apache Spark SQL｜Window Functions：Ranking、Analytic、Aggregate", "source": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-window.html", "id": "CLD-149", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "收支表每列有唯一交易序號。要保留每一筆交易，並加入從本月第一筆到該筆為止的累計金額，應怎樣計算？", "options": ["依金額大小取全月最大值", "按月分區、按交易次序排序，對首列至當前列做窗口 SUM", "對全表只執行一次 COUNT(*)", "按月 GROUP BY 並只輸出該月合計"], "correct": 1, "why": "窗口聚合為每一列計算指定範圍的總和，可同時保留原交易與逐筆累計。", "ref": "網上延伸 · Apache Spark SQL｜Window Functions：Ranking、Analytic、Aggregate", "source": "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-window.html", "id": "CLD-150", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "學生為 RDD 寫了 map 和 filter，但尚未要求輸出，任務面板沒有開始掃描整批檔案。哪個操作會觸發計數作業？", "options": ["呼叫 count()", "再接一個 map", "只把 RDD 變數改名", "再接一個 filter"], "correct": 0, "why": "RDD 轉換通常延遲求值；count 是要求實際結果的動作，會啟動必要的計算。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-151", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "每行文字可含零個或多個標籤。要使下一階段的每個 RDD 元素恰好是一個標籤，而非一列標籤清單，應用哪個轉換？", "options": ["flatMap，逐行回傳該行的標籤集合", "filter，判斷每行有否空格", "sortBy，按標籤數量排列原行", "map，直接把每行轉成標籤清單"], "correct": 0, "why": "flatMap 可讓一個輸入產生零至多個輸出，並將每個標籤展開成獨立元素。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-152", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "同一個昂貴的清洗結果要供多輪模型訓練重用，輸入資料沒有更改。哪種 Spark 處理較能避免反覆執行清洗？", "options": ["把清洗後的 RDD 持久化，首次計算後重用", "只修改原始檔名來標記已處理", "每一輪把相同清洗流程複製到更多變數", "每一輪都重新建立相同的清洗流程"], "correct": 0, "why": "cache 或 persist 可令已算出的分區在後續動作中重用；未保存的分區仍可按依賴重算。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-153", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "一份很小且唯讀的地區代碼對照表要供大量 Spark 任務使用。哪項機制可避免隨每個任務重複傳送完整副本？", "options": ["用 collect 把所有交易資料收回驅動端", "把對照表每一行獨立建成作業", "為每次查碼重新開一個叢集", "廣播變數 broadcast"], "correct": 3, "why": "廣播能把唯讀資料分發並緩存在工作節點，供多個任務重用。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-154", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "執行 Spark 清洗時只想預覽輸出格式的前十筆，完整資料比驅動端記憶體大得多。應選哪個動作？", "options": ["collect() 後才截取十筆", "先把每個元素傳回驅動端，再排除第十一筆起的資料", "將全集轉成驅動端本地清單後排序", "take(10)"], "correct": 3, "why": "take 限制回傳筆數；collect 會把全部元素送回驅動端，可能令記憶體耗盡。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-155", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "要對每家店的數百萬筆交易金額求和，不需要保留個別金額。以 Spark 鍵值 RDD 計算時，哪項做法可先在各分區合併部分小計？", "options": ["使用 reduceByKey 加總相同店號的金額", "把所有金額轉成文字後逐字排序", "把每筆金額當成不同店號", "使用 groupByKey 收齊所有原始金額才相加"], "correct": 0, "why": "加法可分段合併，reduceByKey 可在資料跨節點傳送前先聚合，降低需交換的資料量。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：RDD Operations、Persistence、Shared Variables", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-156", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "排序合併連接中，大部分任務數秒便完成，但含一個熱門商戶的巨大分區需數分鐘。Spark SQL 的哪項自適應優化直接針對此現象？", "options": ["為所有欄位重新命名", "延長每個任務的等待時間", "讓所有商戶都改用熱門商戶的編號", "拆分傾斜的連接分區"], "correct": 3, "why": "熱門鍵使分區大小失衡。自適應傾斜連接可在合適情況下拆分過大的任務並平衡工作量。", "ref": "網上延伸 · Apache Spark SQL｜Performance Tuning：Adaptive Query Execution", "source": "https://spark.apache.org/docs/latest/sql-performance-tuning.html", "id": "CLD-157", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "某查詢的 shuffle 分區起初設得較多，實際過濾後每區只剩少量資料。AQE 可依執行期統計採用甚麼策略？", "options": ["把已過濾掉的列恢復", "停用全部查詢統計", "為每筆剩餘資料獨建一個新分區", "合併相鄰的小型 shuffle 分區"], "correct": 3, "why": "執行期可依實際分區大小合併小區，減少大量微小任務的排程開銷。", "ref": "網上延伸 · Apache Spark SQL｜Performance Tuning：Adaptive Query Execution", "source": "https://spark.apache.org/docs/latest/sql-performance-tuning.html", "id": "CLD-158", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "巴士 08:59 已抵站，網絡中斷令事件到 09:02 才抵達伺服器。月報要求還原實際到站小時，應用哪個時間分組？", "options": ["報表下載時間", "流運算處理該筆資料的時間", "查詢程式編譯時間", "事件記錄的實際到站時間"], "correct": 3, "why": "事件時間描述現實事件的發生時刻，傳輸延遲不應改變到站小時。", "ref": "網上延伸 · Apache Flink｜Streaming Analytics：Event Time and Watermarks", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/streaming_analytics/", "id": "CLD-159", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "一個 Flink 資料流發出代表時間 t 的 watermark。操作員應如何理解這項訊號？", "options": ["所有事件一律要等到翌日再處理", "所有來源在 t 時必然同時停機", "系統認為事件時間已推進至 t，仍可能有較早事件遲到", "t 秒內沒有資料便會自動刪表"], "correct": 2, "why": "Watermark 表示事件時間進度的估計，使窗口可以推進；亂序或遲到事件仍可能出現。", "ref": "網上延伸 · Apache Flink｜Streaming Analytics：Event Time and Watermarks", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/streaming_analytics/", "id": "CLD-160", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "體育館按相鄰且不重疊的每五分鐘區間計進場人次。若採用 [開始, 結束) 的窗口，10:05:00 的事件屬於哪一窗？", "options": ["剛好在邊界而不計入任何窗口", "10:00 至 10:05 的窗口", "同時計入兩個窗口", "10:05 至 10:10 的窗口"], "correct": 3, "why": "滾動窗口首端包含、末端不包含，因此前窗的結束時刻同時是下一窗的開始。", "ref": "網上延伸 · Apache Flink｜DataStream Windows：Window Assigners、Allowed Lateness", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/", "id": "CLD-161", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "運動會要每分鐘更新一次「過去十分鐘」的入場量。哪種窗口配置符合更新頻率與統計範圍？", "options": ["每分鐘一個僅包含該分鐘的窗口", "把所有事件放進全日唯一窗口", "滑動窗口長十分鐘，每分鐘滑動", "每十分鐘一個不重疊的窗口"], "correct": 2, "why": "窗口長度控制回看範圍，滑動步長控制產生新一輪統計的頻率。", "ref": "網上延伸 · Apache Flink｜DataStream Windows：Window Assigners、Allowed Lateness", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/", "id": "CLD-162", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "網站要將同一訪客的一連串操作視為一次瀏覽，間隔超過半小時便另開一次。最合適的分組方式是甚麼？", "options": ["按訪客分鍵，使用空閒間隔為半小時的會話窗口", "全站共用每半小時一個固定窗口", "每天午夜才開始判斷是否同一訪客", "每十次點擊切成一組，不理訪客"], "correct": 0, "why": "會話窗口依連續活動及空閒間隔分組，並可為不同訪客分別計算。", "ref": "網上延伸 · Apache Flink｜DataStream Windows：Window Assigners、Allowed Lateness", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/", "id": "CLD-163", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "窗口已首次輸出結果，但團隊希望仍可處理只遲一小段時間的補傳事件。Flink 事件時間窗口應評估哪個設定？", "options": ["把所有較早事件的時間改成現在才統計", "允許遲到時間，並設計如何更新已輸出的結果", "關閉事件時間，假設抵達次序完全正確", "縮短窗口至一秒便永不會遲到"], "correct": 1, "why": "有限的允許遲到期可延後清理窗口狀態，符合條件的補傳事件有機會更新結果。", "ref": "網上延伸 · Apache Flink｜DataStream Windows：Window Assigners、Allowed Lateness", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/", "id": "CLD-164", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "各水錶事件交錯抵達，程式要維護每隻水錶上一次讀數，以計算用量差。Flink 應怎樣組織狀態？", "options": ["只在全站共用一個變數保存最近一筆讀數", "依水錶編號 keyBy，為每個鍵保存上次讀數", "按用量數值分鍵，把相同讀數當成同一隻錶", "每遇新水錶便清空全站狀態"], "correct": 1, "why": "鍵控狀態按鍵隔離；同一水錶能查到自身前次值，不會混入其他裝置的紀錄。", "ref": "網上延伸 · Apache Flink｜Stateful Stream Processing：Keyed State、State Persistence", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/", "id": "CLD-165", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "流式計數器在故障前已完成檢查點，來源亦可重播。哪項恢復方式可讓計數和輸入位置相互對應？", "options": ["保留目前位置，猜測漏掉的數量", "恢復舊計數後直接跳到最新事件", "把計數清零但只重播最新一筆", "恢復檢查點的計數狀態，從配對的來源位置重播"], "correct": 3, "why": "檢查點協調記錄運算狀態與來源位置，復原兩者後再重播可保持內部狀態一致。", "ref": "網上延伸 · Apache Flink｜Stateful Stream Processing：Keyed State、State Persistence", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/", "id": "CLD-166", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "甲、乙兩場活動分別有一個報名編號 RDD。要得到參加兩場的共同編號集合，哪種轉換直接表達這項操作？", "options": ["cartesian", "union", "sortByKey", "intersection"], "correct": 3, "why": "交集只保留兩個資料集共有的元素；聯集則會納入只參加其中一場的編號。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：Transformations、Actions", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-167", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "資料校對規則明訂「兩欄同為 NULL 算一致，一方缺值才算不一致」。Spark SQL 哪個比較可直接實現此規則並處理正常值？", "options": ["a = b", "a <=> b", "a <> b", "a IS NULL"], "correct": 1, "why": "空值安全等號會把雙方皆 NULL 判為真，只有一方 NULL 判為假，兩方有值則按相等性比較。", "ref": "網上延伸 · Apache Spark SQL｜NULL Semantics：Null-Safe Equality", "source": "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html", "id": "CLD-168", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "某活動每個窗口只需平均等候時間。資料量大，希望每加入一筆便更新固定大小的摘要。累加器最少應保存哪一組量？", "options": ["最長和最短等候時間", "等候時間總和與筆數", "只保存最近一次等候時間", "所有參加者姓名與原始紀錄"], "correct": 1, "why": "總和與筆數能逐筆合併，窗口結束時相除便得算術平均，毋須保留每筆輸入。", "ref": "網上延伸 · Apache Flink｜DataStream Windows：Incremental Aggregation", "source": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/", "id": "CLD-169", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "大數據", "q": "清洗後的 RDD 以單份快取存放。執行節點失效導致某分區快取遺失，但原始輸入和其他依賴仍可用。Spark 如何再次取得該分區？", "options": ["用另一個任意分區的資料代替", "直接以驅動程式的變數名稱重建內容", "把缺失分區永久視為空集合", "根據已記錄的轉換依賴重新計算"], "correct": 3, "why": "RDD 保有產生資料的轉換關係，遺失的快取分區可從可用來源及依賴重算。", "ref": "網上延伸 · Apache Spark｜RDD Programming Guide：Resilient Distributed Datasets、Persistence", "source": "https://spark.apache.org/docs/latest/rdd-programming-guide.html", "id": "CLD-170", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "雲端留言分類器以單詞計數作特徵。「老師提醒學生」和「學生提醒老師」分詞後用了相同的三個詞。兩句的向量有甚麼關係？", "options": ["相同，單詞袋捨棄了詞序", "維度數目不同", "第二句的三個值都較大", "完全相反，主詞換了位置"], "correct": 0, "why": "每個維度只記該詞出現多少次；兩句的詞頻一致。", "ref": "網上延伸 · scikit-learn｜文字特徵擷取", "source": "https://scikit-learn.org/stable/modules/feature_extraction.html", "id": "CLD-171", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "分析投訴時，「滿意」和「不 滿意」常被分到同一類。保留現有單詞特徵時，加上哪類特徵最能直接表達這個局部詞序？", "options": ["相鄰兩詞的組合", "整批文件數目", "每篇的上傳日期", "文章編號"], "correct": 0, "why": "二元詞組可把「不 滿意」作為一項特徵，保留否定詞與後面詞語的相鄰關係。", "ref": "網上延伸 · scikit-learn｜文字特徵擷取", "source": "https://scikit-learn.org/stable/modules/feature_extraction.html", "id": "CLD-172", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "固定詞表依次是「巴士、渡輪、步行」。分好詞的紀錄為「步行 巴士 巴士 的士」，忽略詞表外的詞。計數向量是甚麼？", "options": ["[1, 0, 2]", "[2, 0, 1]", "[2, 1, 1]", "[2, 0, 1, 1]"], "correct": 1, "why": "三個位置按既定詞表排列；新詞「的士」不會令特徵多出一欄。", "ref": "網上延伸 · scikit-learn｜文字特徵擷取", "source": "https://scikit-learn.org/stable/modules/feature_extraction.html", "id": "CLD-173", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "在 1,000 份公告中，「校園」出現在全部文件，「望遠鏡」只出現在 4 份。兩詞在當前文件的詞頻相等，哪個的逆文件頻率較高？", "options": ["兩者必定為零", "校園", "只看本篇詞序才能判斷", "望遠鏡"], "correct": 3, "why": "逆文件頻率考慮有多少份文件包含該詞。分佈越少見，權重越高。", "ref": "網上延伸 · scikit-learn｜文字特徵擷取", "source": "https://scikit-learn.org/stable/modules/feature_extraction.html", "id": "CLD-174", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "新留言持續流入，詞彙太多而無法常駐完整詞表。團隊用固定維度的雜湊向量取代逐詞編號，需要接受甚麼代價？", "options": ["每條留言必須一樣長", "每遇新詞都要增加一欄", "詞頻特徵會自動保留完整詞序", "不同詞可能落在同一欄"], "correct": 3, "why": "雜湊把詞映射至有限欄位，節省詞表空間，但可能發生碰撞。", "ref": "網上延伸 · scikit-learn｜文字特徵擷取", "source": "https://scikit-learn.org/stable/modules/feature_extraction.html", "id": "CLD-175", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "雲端分類器已選定類別 C，接著把多個特徵的條件機率相乘。樸素貝葉斯在這一步用了哪個假設？", "options": ["每篇文件只會包含一個詞", "給定 C 後，各特徵條件獨立", "所有詞在語料中一樣常見", "所有類別出現機率相同"], "correct": 1, "why": "「樸素」假設針對給定類別後的特徵關係，允許以各特徵的條件機率分解聯合機率。", "ref": "網上延伸 · scikit-learn｜樸素貝葉斯", "source": "https://scikit-learn.org/stable/modules/naive_bayes.html", "id": "CLD-176", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "某詞在「表揚」類訓練文件中從未出現。多項式樸素貝葉斯加入正值平滑參數，主要避免甚麼問題？", "options": ["類別數少於文件數", "單一未見詞令該類別的整個似然乘積變為零", "所有常見詞都變為停用詞", "文件長度超過詞表大小"], "correct": 1, "why": "平滑把正的虛擬計數加到詞頻上，未出現也可得到非零機率估計。", "ref": "網上延伸 · scikit-learn｜樸素貝葉斯", "source": "https://scikit-learn.org/stable/modules/naive_bayes.html", "id": "CLD-177", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "同一封通知在兩個類別的似然均為 0.1。類別甲的先驗機率為 0.8，乙為 0.2。按最大後驗規則如何分類？", "options": ["兩類同分", "一定要再量度通知的字數", "選甲", "選乙"], "correct": 2, "why": "未正規化後驗分別為 0.08 與 0.02。正規化不會改變排名。", "ref": "網上延伸 · scikit-learn｜樸素貝葉斯", "source": "https://scikit-learn.org/stable/modules/naive_bayes.html", "id": "CLD-178", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "用連續的室溫、濕度測量值辨別場館類型，計劃在每一類內以均值和方差描述各欄。哪種樸素貝葉斯模型符合此做法？", "options": ["CategoricalNB", "GaussianNB", "BernoulliNB", "MultinomialNB"], "correct": 1, "why": "高斯樸素貝葉斯對各類別中的連續特徵採用高斯分佈建模。", "ref": "網上延伸 · scikit-learn｜樸素貝葉斯", "source": "https://scikit-learn.org/stable/modules/naive_bayes.html", "id": "CLD-179", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "感測器維修時才容易漏報。用中位數補值後，團隊還想保留「這筆曾經缺值」的資訊，可加甚麼欄？", "options": ["將每列重新編號的索引", "補值後整欄的總和", "原值是否缺失的布林欄", "檔案副檔名"], "correct": 2, "why": "缺值指示欄保存缺失模式；補值欄則提供模型可計算的數值。", "ref": "網上延伸 · scikit-learn｜資料缺值處理", "source": "https://scikit-learn.org/stable/modules/impute.html", "id": "CLD-180", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "某站溫度缺值，另外兩個有效鄰居的溫度是 18 和 24 度。KNN 補值已選定這兩個鄰居且等權，結果多少？", "options": ["24 度", "21 度", "42 度", "18 度"], "correct": 1, "why": "等權補值取所選有效鄰居的平均，(18＋24)÷2＝21。", "ref": "網上延伸 · scikit-learn｜資料缺值處理", "source": "https://scikit-learn.org/stable/modules/impute.html", "id": "CLD-181", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "客服資料的「聯絡方式」是電話、電郵等無順序類別。若使用單欄統計補值且須填入既有類別，應選哪個策略？", "options": ["把類別編號後取算術平均", "填入標準差", "填入最大編號的一半", "填入最常見類別"], "correct": 3, "why": "眾數是資料中出現最多的既有類別；對無序代碼取平均沒有類別意義。", "ref": "網上延伸 · scikit-learn｜資料缺值處理", "source": "https://scikit-learn.org/stable/modules/impute.html", "id": "CLD-182", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "想用風速、濕度等其他欄位估計缺失的溫度，而非只看溫度欄的單一統計量。哪種做法能利用欄位關係？", "options": ["每筆溫度均填入同一常數", "只抄寫溫度欄的眾數", "以其他欄位作預測量，迭代估計缺值", "按欄名的字數填入"], "correct": 2, "why": "迭代式多變量補值以其他特徵建立估計模型，可利用欄位間關係。", "ref": "網上延伸 · scikit-learn｜資料缺值處理", "source": "https://scikit-learn.org/stable/modules/impute.html", "id": "CLD-183", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "每台機器各有數百筆相鄰時間的讀數。想估計模型在「從未見過的機器」上的表現，驗證時應怎樣分組？", "options": ["將每台機器最早和最晚的一筆對調", "讓每台機器在每一折都同時提供訓練與驗證資料", "同一機器的讀數放在同一組，整組留出", "把機器編號改成連續整數後隨機切列"], "correct": 2, "why": "整組留出可測試對新機器的泛化；同機器記錄跨集合會混入熟悉的機器特徵。", "ref": "網上延伸 · scikit-learn｜交叉驗證與分組切分", "source": "https://scikit-learn.org/stable/modules/cross_validation.html", "id": "CLD-184", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "每天用過往訂單預測未來需求。評估時模型竟學到驗證日期之後的節慶資料。哪個切分方式最能避免這個問題？", "options": ["每折都把最後一天放入訓練集", "每折只用較早時段訓練，以較後時段驗證", "依每日銷量大小交錯分組", "隨機排列日期再做普通切分"], "correct": 1, "why": "依時間順序向前驗證可模擬實際預測當下可見的資訊。", "ref": "網上延伸 · scikit-learn｜交叉驗證與分組切分", "source": "https://scikit-learn.org/stable/modules/cross_validation.html", "id": "CLD-185", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "希望每一折都呈現接近整體的罕見類別比例，且每類樣本數足以分折。哪項切分符合目標？", "options": ["按預測分數從高到低切段", "分層 K 折", "只以檔案大小分折", "逐列留一驗證"], "correct": 1, "why": "分層切分利用類別標籤維持各折比例，減少少數類在部分折過少的問題。", "ref": "網上延伸 · scikit-learn｜交叉驗證與分組切分", "source": "https://scikit-learn.org/stable/modules/cross_validation.html", "id": "CLD-186", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "交叉驗證時，每折訓練資料互相重疊。把五折結果理解成五次完全獨立的新場館測試，有何問題？", "options": ["驗證資料必須用於更新梯度", "五個分數相加一定為一", "折間重用了大量樣本，並非五套獨立採集的資料", "交叉驗證要求每個樣本永不重用"], "correct": 2, "why": "K 折反覆重用同一份資料的不同子集；結果描述這套分折評估，不能當作五次獨立採樣。", "ref": "網上延伸 · scikit-learn｜交叉驗證與分組切分", "source": "https://scikit-learn.org/stable/modules/cross_validation.html", "id": "CLD-187", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "訓練用標準化後的溫度，部署 API 卻直接餵入攝氏原值，預測明顯異常。服務端應怎樣修正？", "options": ["每筆溫度先四捨五入成整數", "套用訓練時保存的轉換器再預測", "對每一筆請求即時重新估計均值與方差", "為每個請求重建一個隨機模型"], "correct": 1, "why": "模型參數對應訓練時的特徵尺度，推理要重用相同轉換參數。", "ref": "網上延伸 · scikit-learn｜常見陷阱與管線", "source": "https://scikit-learn.org/stable/common_pitfalls.html", "id": "CLD-188", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "在全部 10,000 筆資料上用標籤選出最相關的 20 欄，再切出測試集。分數可能過度樂觀，原因是甚麼？", "options": ["相關係數只容許正值", "特徵數必須等於樣本數", "測試標籤已參與選欄", "選 20 欄令測試集自動變大"], "correct": 2, "why": "雖未用測試樣本擬合最終模型，特徵選擇已把測試標籤資訊帶入流程。", "ref": "網上延伸 · scikit-learn｜常見陷阱與管線", "source": "https://scikit-learn.org/stable/common_pitfalls.html", "id": "CLD-189", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "要用交叉驗證比較「補值＋分類」的組合，哪個設計確保每折的補值器只學到本折訓練資料？", "options": ["把補值與分類封裝於管線，再對整條管線交叉驗證", "每折都用驗證集的均值補訓練集", "先對整個資料集補值，再只驗證分類器", "把所有缺值當作驗證標籤"], "correct": 0, "why": "交叉驗證會在每折訓練子集重新擬合管線的各步驟，再套用於該折驗證子集。", "ref": "網上延伸 · scikit-learn｜常見陷阱與管線", "source": "https://scikit-learn.org/stable/common_pitfalls.html", "id": "CLD-190", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "隨機森林每棵樹用有放回抽樣得到訓練資料。對某筆樣本計算袋外預測時，應採用哪幾棵樹？", "options": ["訓練時沒有抽中該筆樣本的樹", "訓練時抽中它最多次的樹", "只用森林裡第一棵樹", "所有訓練誤差為零的樹"], "correct": 0, "why": "袋外樣本未參與相應樹的擬合，因此可用這些樹對它產生留出預測。", "ref": "網上延伸 · scikit-learn｜集成學習", "source": "https://scikit-learn.org/stable/modules/ensemble.html", "id": "CLD-191", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "三個模型給正類的機率為 0.8、0.7、0.1。等權軟投票並以 0.5 作分類門檻，結果是甚麼？", "options": ["負類，三者中位數低於 0.5", "正類，平均約 0.533", "正類，三者乘積大於 0.5", "負類，最低機率為 0.1"], "correct": 1, "why": "軟投票合併類別機率，(0.8＋0.7＋0.1)÷3 略大於 0.5。", "ref": "網上延伸 · scikit-learn｜集成學習", "source": "https://scikit-learn.org/stable/modules/ensemble.html", "id": "CLD-192", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "三個分類器的票重為 1、1、3，預測依次為甲、甲、乙。以加權硬投票決定類別，哪一類勝出？", "options": ["甲，共 3 票重", "乙，共 3 票重", "兩類的票重相等", "甲，因為只計人數"], "correct": 1, "why": "兩個甲的權重合計 2，乙的權重為 3，依加權票數取乙。", "ref": "網上延伸 · scikit-learn｜集成學習", "source": "https://scikit-learn.org/stable/modules/ensemble.html", "id": "CLD-193", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "建立堆疊模型時，第二層需要學習各第一層模型的輸出。為減少過度樂觀，應拿哪種訓練特徵給第二層？", "options": ["第一層對各樣本的折外預測", "第一層對自己訓練過的所有樣本所作的近乎滿分預測", "直接用真實標籤代替每個模型的輸出", "只用第一層模型的檔名"], "correct": 0, "why": "折外預測由沒看過該樣本的基模型產生，更接近第二層在推理時會收到的訊號。", "ref": "網上延伸 · scikit-learn｜集成學習", "source": "https://scikit-learn.org/stable/modules/ensemble.html", "id": "CLD-194", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "用平方誤差做梯度提升回歸，本輪真值為 12，當前模型預測 9。下一個弱學習器應學習哪個殘差目標？", "options": ["−3", "3", "21", "9"], "correct": 1, "why": "平方誤差下，下一輪擬合真值減去目前預測的殘差，12−9＝3。", "ref": "網上延伸 · scikit-learn｜集成學習", "source": "https://scikit-learn.org/stable/modules/ensemble.html", "id": "CLD-195", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "某點到同群其他點的平均距離 a＝2，到最近其他群的平均距離 b＝5。按 s＝(b−a)/max(a,b)，輪廓係數是多少？", "options": ["1.5", "0.6", "0.4", "−0.6"], "correct": 1, "why": "分子是 3，分母是 5，得 0.6。這個點平均較接近自己的群。", "ref": "網上延伸 · scikit-learn｜以輪廓係數選擇聚類數", "source": "https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html", "id": "CLD-196", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "某分群圖中，一個點的輪廓係數明顯為負。哪個解讀最合理？", "options": ["它所在的群一定是最大群", "整個分群的平均分一定為負", "該點一定是原始資料輸入錯誤", "它平均更靠近另一個群，值得檢查歸屬"], "correct": 3, "why": "負值代表群內平均距離大於到最近其他群的平均距離，只能直接描述這個點。", "ref": "網上延伸 · scikit-learn｜以輪廓係數選擇聚類數", "source": "https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html", "id": "CLD-197", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "兩個 K-means 方案平均輪廓係數接近。要看其中是否有一整群被錯配，除平均值外應優先比較甚麼？", "options": ["兩個模型檔名的長度", "運算後資料按哪一欄排序", "分群繪製的輪廓係數分佈與負值區段", "各方案的群編號是否一樣"], "correct": 2, "why": "平均值會掩蓋局部問題，按群呈現樣本輪廓值可看出哪些群的分隔較差。", "ref": "網上延伸 · scikit-learn｜以輪廓係數選擇聚類數", "source": "https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html", "id": "CLD-198", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "雲端訓練作業有 960 筆樣本，batch size 為 32。每個批次更新一次，完整一個 epoch 有多少次更新？", "options": ["30", "960", "30,720", "32"], "correct": 0, "why": "每輪遍歷 960 筆，剛好分成 960÷32＝30 個批次。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-199", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "PyTorch 訓練迴圈連續呼叫 backward()，本意是每批獨立更新，卻從未清除舊梯度。下一批的梯度會怎樣？", "options": ["自動覆蓋成全零", "與先前保留的梯度累加", "只保留每批的最大值", "自動換算為準確率"], "correct": 1, "why": "PyTorch 預設累加梯度。要讓每批獨立更新，須在適當時機清除先前梯度。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-200", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "一個參數 w＝2，當前梯度為 −3。普通 SGD 的學習率是 0.1，未用動量或正則化。更新後 w 是多少？", "options": ["1.7", "2.03", "−0.3", "2.3"], "correct": 3, "why": "更新式為 w←w−學習率×梯度，所以 2−0.1×(−3)＝2.3。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-201", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "訓練記錄顯示已算出 loss，也已 backward()，參數值卻完全相同。哪個被遺漏的操作會直接導致此現象？", "options": ["記錄 epoch 開始時間", "執行 optimizer.step()", "讀取資料集長度", "把 loss 印成三位小數"], "correct": 1, "why": "反向傳播計算梯度，最佳化器的 step 才使用梯度更新參數。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-202", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "模型用交叉熵訓練互斥類別，推理時要回傳一個類別編號。拿到每筆各類別的 logits 後，應怎樣選？", "options": ["取分數最高的類別索引", "回傳批次的第一筆標籤", "取絕對值最小的分數作編號", "把所有分數相加當作類別編號"], "correct": 0, "why": "最高 logit 對應最高 softmax 機率，argmax 會取得預測類別。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-203", "tech": true, "track": "cloud", "tag": "網上延伸"},
{"topic": "雲上 AI", "q": "監控程式只驗證模型準確率，不做任何參數更新。以 torch.no_grad() 包住驗證推理有甚麼直接用途？", "options": ["自動增加驗證樣本", "自動把所有模型切換為訓練模式", "自動把錯誤標籤改正", "省去為反向傳播記錄梯度計算圖的開銷"], "correct": 3, "why": "不需要求導時可關閉梯度記錄；模型的訓練或評估模式另行設定。", "ref": "網上延伸 · PyTorch｜模型參數最佳化教學", "source": "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html", "id": "CLD-204", "tech": true, "track": "cloud", "tag": "網上延伸"}
];
