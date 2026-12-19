

(function(){
"use strict";
var API="https://investor-backend.capy-ai.workers.dev";
var POLICY_IDS=["youth-living-subsidy","macao-youth-startup","micro-drama-location"];
var S={
zh:{entry:"测一下够不够格",guideT:"领取补贴",guideS:"青年生活补贴 · 创业企业认定 · 微短剧取景奖励，答几道题直接出结论",title:"测测你够不够格",eligSuffix:"够不够格",subAbout:"约 1 分钟",subQ:"道题",close:"关闭",pickHint:"先选一项要测的政策",hotT:"热门问答",pYouth:"澳门青年生活补贴",pStartup:"澳青创业企业认定",pDrama:"微短剧取景奖励",pOther:"其他政策",otherPh:"输入政策名称",tellMe:"告诉我",change:"换一项",loading:"正在加载题目…",loadFail:"题目没加载出来，可能是网络问题。",retry:"重试",useChat:"改用对话方式",submitFail:"提交没成功，请检查网络后重试。",submitNet:"提交没成功：连不上服务器。答案已保存，网络恢复后点提交重试，或点下方按钮改用对话方式继续。",submitHttp:function(s){return "提交没成功：服务器出错（"+s+"）。答案已保存，请稍后点提交重试，或点下方按钮改用对话方式继续。";},submitTimeout:"提交没成功：等服务器响应超时了。答案已保存，请点提交重试，或点下方按钮改用对话方式继续。",retrying:"正在重试…",filled:function(a,b){return "已填 "+a+"/"+b;},remain:function(n){return "还差 "+n+" 题";},allDone:"可以提交了",submit:"提交",submitting:"正在算…",submitted:"已提交",errNum:"请输入不小于 0 的数字",errPct:"百分比不能超过 100",prefilled:"根据你刚才说的已填好，可改",yes:"是",no:"否",vOk:"可申",vNear:"差一项",vNo:"不可申",amount:"金额",benefitsT:"分项权益",fit:"符合",unfit:"不符合",missingT:"差项",basisT:"依据",materialsT:"材料清单",portalT:"申报入口",portalPending:"申报入口待官方指南确认",windowT:"申报窗口",validityT:"有效期",pendingWord:"待确认",subT:"订阅申报提醒",subBtn:"到期提醒我",subOk:"已订阅，窗口开始和截止前会提醒你。",subOkNoWin:"已订阅，有窗口日期后按开始前 7 天、截止前 3 天提醒你。",subWxOk:"已记录你的需求；微信提醒通道尚未接通，接通前不会通过微信发送提醒。",chanOff:"未接通、暂不可选",chanWxNote:"微信通道未接通，填写微信号仅记需求，不承诺送达。",kitReady:function(a,b){return "已备 "+a+"/"+b;},rentT:"租金补贴材料",agT:"需要代办？",agNote:"Capy 仅提供机构信息，是否委托由你决定；代办服务的履约由机构负责。Capy 不会把你的资料提供给机构。",subFail:"订阅没成功，请稍后再试。",subPhEmail:"邮箱地址",subPhWa:"WhatsApp 号码",subPhWx:"微信号",chanEmail:"邮箱",chanWa:"WhatsApp",chanWx:"微信",disclaimer:"结论按政策原文规则算出，仅供参考，以官方指南为准。",edit:"修改答案",again:"再测一项",kitFail:"材料清单没加载出来，请稍后在对话里问我要。",uMonths:"个月",uYears:"年",uDays:"天",uPct:"%",uSeconds:"秒",uEpisodes:"集",uSpots:"个",otherPrefix:"帮我测一下 ",reportT:"回填进度",repSubmitted:"已申报",repApproved:"已获批",repRejected:"被拒",repAbandoned:"已放弃",repReasonPh:"原因（可选，如被拒理由）",repBtn:"提交进度",repOk:"进度已更新。",repFail:"提交失败，请重试。",relT:"相关政策",relFull:"查看全文",relCollapse:"收起",detailNote:"政策全文 · 被引用的条款已高亮",actCopy:"复制",ctxDel:"删除",copiedOk:"已复制",copyFail:"复制失败，请重试"},
en:{entry:"Check my eligibility",guideT:"Claim Subsidies",guideS:"Youth living subsidy · startup certification · micro-drama reward — a few questions, one verdict",title:"Check your eligibility",eligSuffix:" eligibility check",subAbout:"About 1 minute",subQ:"questions",close:"Close",pickHint:"Pick a policy to check",hotT:"Hot Q&A",pYouth:"Macao Youth Living Subsidy",pStartup:"Macao Youth Startup Certification",pDrama:"Micro-drama Filming Reward",pOther:"Another policy",otherPh:"Type the policy name",tellMe:"Tell me",change:"Change",loading:"Loading questions…",loadFail:"Couldn't load the questions — likely a network issue.",retry:"Retry",useChat:"Use chat instead",submitFail:"Submission failed. Check your connection and try again.",submitNet:"Couldn't submit: the server is unreachable. Your answers are saved — retry once your connection is back, or continue in chat below.",submitHttp:function(s){return "Couldn't submit: server error ("+s+"). Your answers are saved — please retry in a moment, or continue in chat below.";},submitTimeout:"Couldn't submit: the server took too long to respond. Your answers are saved — please retry, or continue in chat below.",retrying:"Retrying…",filled:function(a,b){return "Answered "+a+"/"+b;},remain:function(n){return n+" more to go";},allDone:"Ready",submit:"Submit",submitting:"Checking…",submitted:"Submitted",errNum:"Enter a number of 0 or more",errPct:"Percentage can't exceed 100",prefilled:"Pre-filled from what you said — you can change it",yes:"Yes",no:"No",vOk:"Eligible",vNear:"One item short",vNo:"Not eligible",amount:"Amount",benefitsT:"Benefit breakdown",fit:"Meets",unfit:"Doesn't meet",missingT:"What's missing",basisT:"Basis",materialsT:"Materials checklist",portalT:"Where to apply",portalPending:"Application link pending the official guide",windowT:"Application window",validityT:"Valid",pendingWord:"TBC",subT:"Get deadline reminders",subBtn:"Remind me",subOk:"Subscribed — we'll remind you before the window opens and the deadline.",subOkNoWin:"Subscribed — once window dates are set, we'll remind you 7 days before the window opens and 3 days before the deadline.",subWxOk:"Your request has been noted. The WeChat reminder channel isn't connected yet, so no reminders will be sent via WeChat until it is.",chanOff:"Not connected yet — unavailable",chanWxNote:"The WeChat channel isn't connected yet. Entering your WeChat ID only records your request — delivery is not promised.",kitReady:function(a,b){return "Ready "+a+" of "+b;},rentT:"Rent subsidy materials",agT:"Need an agent?",agNote:"Capy only provides agency information; whether to engage one is up to you, and the agency is responsible for its own service. Capy does not pass your details to agencies.",subFail:"Subscription didn't go through. Please try again later.",subPhEmail:"Email address",subPhWa:"WhatsApp number",subPhWx:"WeChat ID",chanEmail:"Email",chanWa:"WhatsApp",chanWx:"WeChat",disclaimer:"Verdict computed from the policy text; for reference only — the official guide prevails.",edit:"Edit answers",again:"Check another",kitFail:"Couldn't load the materials list — ask me in chat later.",uMonths:"months",uYears:"years",uDays:"days",uPct:"%",uSeconds:"sec",uEpisodes:"episodes",uSpots:"",otherPrefix:"check my eligibility: ",reportT:"Update progress",repSubmitted:"Submitted",repApproved:"Approved",repRejected:"Rejected",repAbandoned:"Abandoned",repReasonPh:"Reason (optional, e.g. rejection reason)",repBtn:"Submit update",repOk:"Progress updated.",repFail:"Submission failed, please try again.",relT:"Related policies",relFull:"Full text",relCollapse:"Collapse",detailNote:"Full policy text · cited clauses highlighted",actCopy:"Copy",ctxDel:"Delete",copiedOk:"Copied",copyFail:"Copy failed, please try again"},
ja:{entry:"資格をチェック",guideT:"補助金を受け取る",guideS:"青年生活補助・起業企業認定・短編ドラマ撮影奨励 — 数問で判定",title:"資格チェック",eligSuffix:"の資格チェック",subAbout:"約1分",subQ:"問",close:"閉じる",pickHint:"チェックする政策を選んでください",hotT:"人気のQ&A",pYouth:"マカオ青年生活補助",pStartup:"マカオ青年起業企業認定",pDrama:"短編ドラマ撮影奨励金",pOther:"その他の政策",otherPh:"政策名を入力",tellMe:"伝える",change:"変更",loading:"質問を読み込み中…",loadFail:"質問を読み込めませんでした。ネットワークの問題かもしれません。",retry:"再試行",useChat:"チャットで続ける",submitFail:"送信に失敗しました。接続を確認して再試行してください。",submitNet:"送信できませんでした：サーバーに接続できません。回答は保存されています。接続が戻ったら再送信するか、下のボタンからチャットで続けてください。",submitHttp:function(s){return "送信できませんでした：サーバーエラー（"+s+"）。回答は保存されています。少し待って再送信するか、下のボタンからチャットで続けてください。";},submitTimeout:"送信できませんでした：サーバーの応答がタイムアウトしました。回答は保存されています。再送信するか、下のボタンからチャットで続けてください。",retrying:"再試行中…",filled:function(a,b){return "回答済み "+a+"/"+b;},remain:function(n){return "あと "+n+" 問";},allDone:"送信できます",submit:"送信",submitting:"判定中…",submitted:"送信済み",errNum:"0以上の数値を入力してください",errPct:"100%を超えられません",prefilled:"先ほどの内容から入力済みです。変更できます",yes:"はい",no:"いいえ",vOk:"申請可",vNear:"あと1項目",vNo:"申請不可",amount:"金額",benefitsT:"項目別",fit:"該当",unfit:"非該当",missingT:"不足項目",basisT:"根拠",materialsT:"提出資料",portalT:"申請先",portalPending:"申請リンクは公式ガイド確認待ち",windowT:"申請期間",validityT:"有効期間",pendingWord:"確認待ち",subT:"締切リマインダー",subBtn:"リマインドする",subOk:"登録しました。開始前と締切前にお知らせします。",subOkNoWin:"登録しました。申請期間の日程が決まり次第、開始の7日前と締切の3日前にご連絡します。",subWxOk:"ご希望を記録しました。WeChatの通知チャネルは未接続のため、接続されるまでWeChatでの通知は送信されません。",chanOff:"未接続・選択不可",chanWxNote:"WeChatチャネルは未接続です。IDの入力はご希望の記録のみで、配信をお約束するものではありません。",kitReady:function(a,b){return a+"/"+b+" 準備済み";},rentT:"賃料補助の資料",agT:"代行が必要ですか？",agNote:"Capyは機関の情報提供のみを行い、代行サービスの履行は各機関の責任です。あなたの情報を機関に提供することはありません。",subFail:"登録できませんでした。後でもう一度お試しください。",subPhEmail:"メールアドレス",subPhWa:"WhatsApp番号",subPhWx:"WeChat ID",chanEmail:"メール",chanWa:"WhatsApp",chanWx:"WeChat",disclaimer:"判定は政策原文のルールで計算した参考情報です。公式ガイドが優先します。",edit:"回答を修正",again:"別の政策をチェック",kitFail:"資料リストを読み込めませんでした。後でチャットで聞いてください。",uMonths:"か月",uYears:"年",uDays:"日",uPct:"%",uSeconds:"秒",uEpisodes:"話",uSpots:"か所",otherPrefix:"資格をチェックして：",reportT:"進捗を更新",repSubmitted:"申請済み",repApproved:"承認済み",repRejected:"却下",repAbandoned:"放棄",repReasonPh:"理由（任意、却下理由など）",repBtn:"進捗を送信",repOk:"進捗を更新しました。",repFail:"送信に失敗しました。もう一度お試しください。",relT:"関連政策",relFull:"全文を見る",relCollapse:"閉じる",detailNote:"政策全文・引用された条項をハイライト表示",actCopy:"コピー",ctxDel:"削除",copiedOk:"コピーしました",copyFail:"コピーに失敗しました。もう一度お試しください"},
pt:{entry:"Verificar elegibilidade",guideT:"Resgatar Subsídio",guideS:"Subsídio de vida jovem · certificação de startup · prémio de filmagem — poucas perguntas, uma conclusão",title:"Verifique a sua elegibilidade",eligSuffix:" — verificar elegibilidade",subAbout:"Cerca de 1 minuto",subQ:"perguntas",close:"Fechar",pickHint:"Escolha uma política para verificar",hotT:"Perguntas frequentes",pYouth:"Subsídio de Vida para Jovens de Macau",pStartup:"Certificação de Startup Jovem de Macau",pDrama:"Prémio de Filmagem de Microdramas",pOther:"Outra política",otherPh:"Escreva o nome da política",tellMe:"Enviar",change:"Trocar",loading:"A carregar perguntas…",loadFail:"Não foi possível carregar as perguntas — provável problema de rede.",retry:"Tentar de novo",useChat:"Usar o chat",submitFail:"O envio falhou. Verifique a ligação e tente de novo.",submitNet:"Não foi possível enviar: servidor inacessível. As suas respostas estão guardadas — tente de novo quando a ligação voltar, ou continue no chat com o botão abaixo.",submitHttp:function(s){return "Não foi possível enviar: erro do servidor ("+s+"). As suas respostas estão guardadas — tente de novo dentro de momentos, ou continue no chat com o botão abaixo.";},submitTimeout:"Não foi possível enviar: o servidor demorou demasiado a responder. As suas respostas estão guardadas — tente de novo, ou continue no chat com o botão abaixo.",retrying:"A tentar de novo…",filled:function(a,b){return "Respondidas "+a+"/"+b;},remain:function(n){return "Faltam "+n;},allDone:"Pronto",submit:"Enviar",submitting:"A verificar…",submitted:"Enviado",errNum:"Introduza um número de 0 ou mais",errPct:"A percentagem não pode passar de 100",prefilled:"Preenchido com o que disse — pode alterar",yes:"Sim",no:"Não",vOk:"Elegível",vNear:"Falta um item",vNo:"Não elegível",amount:"Montante",benefitsT:"Por benefício",fit:"Cumpre",unfit:"Não cumpre",missingT:"O que falta",basisT:"Base",materialsT:"Lista de materiais",portalT:"Onde candidatar",portalPending:"Ligação de candidatura aguarda o guia oficial",windowT:"Prazo de candidatura",validityT:"Validade",pendingWord:"a confirmar",subT:"Lembretes de prazo",subBtn:"Lembrar-me",subOk:"Subscrito — avisamos antes da abertura e do fecho.",subOkNoWin:"Subscrito — quando houver datas da janela, avisamos 7 dias antes da abertura e 3 dias antes do fecho.",subWxOk:"O seu pedido foi registado. O canal de lembretes por WeChat ainda não está ligado, pelo que não serão enviados lembretes por WeChat até lá.",chanOff:"Ainda não ligado — indisponível",chanWxNote:"O canal WeChat ainda não está ligado. Indicar o seu WeChat ID apenas regista o pedido — a entrega não é prometida.",kitReady:function(a,b){return "Preparados "+a+"/"+b;},rentT:"Materiais do subsídio de renda",agT:"Precisa de um agente?",agNote:"A Capy apenas fornece informações sobre as instituições; cabe-lhe decidir se as contrata, e a prestação do serviço é da responsabilidade da instituição. A Capy não partilha os seus dados com as instituições.",subFail:"A subscrição falhou. Tente mais tarde.",subPhEmail:"Endereço de email",subPhWa:"Número WhatsApp",subPhWx:"WeChat ID",chanEmail:"Email",chanWa:"WhatsApp",chanWx:"WeChat",disclaimer:"Conclusão calculada pelas regras do texto oficial; apenas referência — prevalece o guia oficial.",edit:"Editar respostas",again:"Verificar outra",kitFail:"Não foi possível carregar os materiais — peça no chat mais tarde.",uMonths:"meses",uYears:"anos",uDays:"dias",uPct:"%",uSeconds:"s",uEpisodes:"episódios",uSpots:"",otherPrefix:"verificar elegibilidade: ",reportT:"Atualizar progresso",repSubmitted:"Enviado",repApproved:"Aprovado",repRejected:"Rejeitado",repAbandoned:"Abandonado",repReasonPh:"Motivo (opcional, ex. motivo da rejeição)",repBtn:"Enviar atualização",repOk:"Progresso atualizado.",repFail:"Falha no envio, tente novamente.",relT:"Políticas relacionadas",relFull:"Texto completo",relCollapse:"Recolher",detailNote:"Texto completo da política · cláusulas citadas em destaque",actCopy:"Copiar",ctxDel:"Eliminar",copiedOk:"Copiado",copyFail:"Falha ao copiar, tente novamente"},
ko:{entry:"자격 확인하기",guideT:"보조금 받기",guideS:"청년 생활보조 · 창업기업 인증 · 숏드라마 촬영 장려금 — 몇 가지 질문으로 결론",title:"자격 확인",eligSuffix:" 자격 확인",subAbout:"약 1분",subQ:"문항",close:"닫기",pickHint:"확인할 정책을 선택하세요",hotT:"인기 Q&A",pYouth:"마카오 청년 생활보조",pStartup:"마카오 청년 창업기업 인증",pDrama:"숏드라마 촬영 장려금",pOther:"기타 정책",otherPh:"정책 이름 입력",tellMe:"알려주기",change:"변경",loading:"질문 불러오는 중…",loadFail:"질문을 불러오지 못했습니다. 네트워크 문제일 수 있습니다.",retry:"다시 시도",useChat:"대화로 계속",submitFail:"제출에 실패했습니다. 연결을 확인하고 다시 시도하세요.",submitNet:"제출하지 못했습니다: 서버에 연결할 수 없습니다. 답변은 저장되어 있으니, 연결이 돌아오면 다시 제출하거나 아래 버튼으로 대화에서 계속하세요.",submitHttp:function(s){return "제출하지 못했습니다: 서버 오류("+s+"). 답변은 저장되어 있으니 잠시 후 다시 제출하거나 아래 버튼으로 대화에서 계속하세요.";},submitTimeout:"제출하지 못했습니다: 서버 응답 시간이 초과되었습니다. 답변은 저장되어 있으니 다시 제출하거나 아래 버튼으로 대화에서 계속하세요.",retrying:"다시 시도 중…",filled:function(a,b){return "답변 "+a+"/"+b;},remain:function(n){return n+"개 남음";},allDone:"제출할 수 있습니다",submit:"제출",submitting:"확인 중…",submitted:"제출됨",errNum:"0 이상의 숫자를 입력하세요",errPct:"100%를 초과할 수 없습니다",prefilled:"방금 말씀하신 내용으로 채웠습니다. 수정할 수 있어요",yes:"예",no:"아니요",vOk:"신청 가능",vNear:"한 가지 부족",vNo:"신청 불가",amount:"금액",benefitsT:"항목별 세부",fit:"충족",unfit:"미충족",missingT:"부족한 항목",basisT:"근거",materialsT:"제출 서류",portalT:"신청 창구",portalPending:"신청 링크는 공식 가이드 확인 대기 중",windowT:"신청 기간",validityT:"유효 기간",pendingWord:"확인 대기",subT:"마감 알림 구독",subBtn:"알림 받기",subOk:"구독했습니다. 시작 전과 마감 전에 알려드립니다.",subOkNoWin:"구독했습니다. 신청 기간 날짜가 정해지면 시작 7일 전과 마감 3일 전에 알려드립니다.",subWxOk:"요청이 기록되었습니다. 위챗 알림 채널이 아직 연결되지 않아, 연결되기 전까지는 위챗으로 알림이 발송되지 않습니다.",chanOff:"아직 연결되지 않음 · 선택 불가",chanWxNote:"위챗 채널은 아직 연결되지 않았습니다. 위챗 ID 입력은 요청 기록용일 뿐이며, 전달을 약속하지 않습니다.",kitReady:function(a,b){return a+"/"+b+" 준비 완료";},rentT:"임대료 보조 서류",agT:"대행이 필요하신가요?",agNote:"Capy는 기관 정보만 제공하며, 대행 서비스의 이행은 해당 기관의 책임입니다. Capy는 이용자의 정보를 기관에 제공하지 않습니다.",subFail:"구독에 실패했습니다. 나중에 다시 시도하세요.",subPhEmail:"이메일 주소",subPhWa:"WhatsApp 번호",subPhWx:"위챗 ID",chanEmail:"이메일",chanWa:"WhatsApp",chanWx:"위챗",disclaimer:"결론은 정책 원문 규칙으로 계산한 참고용이며, 공식 가이드가 우선합니다.",edit:"답변 수정",again:"다른 정책 확인",kitFail:"서류 목록을 불러오지 못했습니다. 나중에 대화로 물어보세요.",uMonths:"개월",uYears:"년",uDays:"일",uPct:"%",uSeconds:"초",uEpisodes:"회",uSpots:"곳",otherPrefix:"자격 확인: ",reportT:"진행 상황 업데이트",repSubmitted:"신청 완료",repApproved:"승인됨",repRejected:"거절됨",repAbandoned:"포기",repReasonPh:"사유(선택, 거절 사유 등)",repBtn:"진행 상황 제출",repOk:"진행 상황이 업데이트되었습니다.",repFail:"제출에 실패했습니다. 다시 시도해 주세요.",relT:"관련 정책",relFull:"전문 보기",relCollapse:"접기",detailNote:"정책 전문 · 인용된 조항이 강조 표시됩니다",actCopy:"복사",ctxDel:"삭제",copiedOk:"복사했어요",copyFail:"복사에 실패했어요. 다시 시도해 주세요"}
};
var PNAME={ "youth-living-subsidy":"pYouth", "macao-youth-startup":"pStartup", "micro-drama-location":"pDrama" };
var HOT_POOL=["是否永久性澳门居民身份才能申请？","2025 年 1 月份转为澳门居民身份，这种情况是否符合政策要求？","超过 45 岁的高级人才是否可以申请就业补贴？","补贴申请是由个人申请还是企业申请？","有在澳门兼职，能否申请补贴？","我是业主，我要用自己在合作区的房产办理公司登记，应如何提供住所证明？","我是租客，我向业主租了合作区的商铺，办理公司登记时应如何提供住所证明？","外国人来华工作许可在哪里办理？","天沐英才计划是什么？","数字澳门元是什么？"];
function hotPick(){
  var pool=HOT_POOL.slice();
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t;}
  return pool.slice(0,2);
}
var UNITK={months_paid:"uMonths",break_months:"uMonths",months_in_base:"uMonths",contract_years:"uYears",working_days_hq:"uDays",macao_share_pct:"uPct",seconds:"uSeconds",episodes:"uEpisodes",spots:"uSpots"};
var DKEY="capyQuizDraftV1";
function lang(){var l=window.LANG||"zh";return S[l]?l:"zh";}
function T(k){var d=S[lang()];return d[k]!==undefined?d[k]:S.zh[k];}
function msgsEl(){return document.getElementById("assistant-messages");}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function matchPolicy(t){
  if(!t)return null; t=String(t);
  if(/微短剧|取景|短剧/.test(t))return "micro-drama-location";
  if(/创业企业|澳青|青年创业|创业/.test(t))return "macao-youth-startup";
  if(/生活补贴|青年补贴|奖补/.test(t))return "youth-living-subsidy";
  return null;
}
function sendAsChat(text){
  window.__capyQuizBypass=true;
  var ta=document.getElementById("assistant-input"),form=document.getElementById("assistant-form");
  if(!ta||!form)return;
  ta.value=text;
  ta.dispatchEvent(new Event("input",{bubbles:true}));
  if(form.requestSubmit)form.requestSubmit();
  else form.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}));
}
var TRIG=/帮我测|测一下|测测|够不够格|自测|check my eligibility|am i eligible|eligibility check|check if i qualify|資格をチェック|チェックして|verificar (a )?elegibilidade|sou elegível|자격 확인|자격이 되는지/i;
function isBareTrigger(t){
  if(matchPolicy(t))return false;
  var rest=String(t||"")
    .replace(/check my eligibility|am i eligible|eligibility check|check if i qualify|資格をチェック|チェックして|verificar (a )?elegibilidade|sou elegível|자격 확인|자격이 되는지/gi," ")
    .replace(/测测你够不够格|帮我测一下|帮我测|测一下|测一测|测测|够不够格|自测|我想|我要|帮我|一下|测/g," ")
    .replace(/[\s!！。.,，、;；:：?？~～…·]/g,"");
  return rest.length===0;
}
window.__capyQuizTrigger=function(text){
  if(window.__capyQuizBypass){window.__capyQuizBypass=false;return false;}
  var t=String(text||"").trim();
  if(!t||!TRIG.test(t))return false;
  var p=matchPolicy(t);
  if(t.length>60&&!p)return false;
  if(isBareTrigger(t)){if(window.__capyQuizPending)window.__capyQuizPending();}
  else if(window.__capyUserTitle)window.__capyUserTitle(t);
  openQuiz(p);
  return true;
};
function loadDraft(){try{return JSON.parse(window.localStorage.getItem(DKEY)||"null");}catch(e){return null;}}
function saveDraft(){if(!card||!card.policy)return;try{window.localStorage.setItem(DKEY,JSON.stringify({policy:card.policy,answers:card.answers}));}catch(e){}}
function clearDraft(){try{window.localStorage.removeItem(DKEY);}catch(e){}}
var CKEY="capyKitChecksV1";
function loadKitChecks(pid){try{var all=JSON.parse(window.localStorage.getItem(CKEY)||"{}");return all[pid]||{};}catch(e){return{};}}
function saveKitChecks(pid,m){try{var all=JSON.parse(window.localStorage.getItem(CKEY)||"{}");all[pid]=m;window.localStorage.setItem(CKEY,JSON.stringify(all));}catch(e){}}
var card=null;
function closeCard(){
  if(card&&card.detailEl&&card.detailEl.parentNode)card.detailEl.parentNode.removeChild(card.detailEl);
  if(card&&card.el&&card.el.parentNode)card.el.parentNode.removeChild(card.el);
  card=null;
  var w=document.getElementById("assistant-welcome"),m=msgsEl();
  if(w&&m)w.hidden=!!m.querySelector(".msg");
}
function openQuiz(policyId){
  var m=msgsEl(); if(!m)return;
  closeCard();
  var el=document.createElement("div");
  el.className="msg quiz-card";
  el.innerHTML='<div class="quiz-head"><div><div class="quiz-title"></div><div class="quiz-sub"></div></div><button type="button" class="quiz-x" aria-label="">&times;</button></div><div class="quiz-body"></div>';
  el.querySelector(".quiz-title").textContent=T("title");
  el.querySelector(".quiz-x").setAttribute("aria-label",T("close"));
  card={el:el,body:el.querySelector(".quiz-body"),sub:el.querySelector(".quiz-sub"),policy:null,questions:[],answers:{},invalid:{},prefilled:{},state:"pick",result:null,kit:null,kitErr:false,subChan:"email",subDone:false,subId:null,detailEl:null};
  el.querySelector(".quiz-x").addEventListener("click",function(){saveDraft();closeCard();});
  m.appendChild(el);
  if(window.__capyQuizPending)window.__capyQuizPending();
  var w=document.getElementById("assistant-welcome");
  if(w)w.hidden=true;
  m.scrollTop=m.scrollHeight;
  var pid=policyId||null;
  if(pid&&POLICY_IDS.indexOf(pid)>=0)selectPolicy(pid);
  else renderPick();
}
function setSub(extra){
  if(!card)return;
  card.sub.textContent=T("subAbout")+(extra?" · "+extra:"");
}
function renderPick(){
  if(!card)return;
  card.state="pick";card.policy=null;setSub("");
  var b=card.body;b.innerHTML="";
  var hint=document.createElement("div");hint.className="quiz-hint";hint.textContent=T("pickHint");b.appendChild(hint);
  var chips=document.createElement("div");chips.className="quiz-chips";
  POLICY_IDS.forEach(function(pid){
    var c=document.createElement("button");c.type="button";c.className="quiz-chip";c.textContent=T(PNAME[pid]);
    c.addEventListener("click",function(){selectPolicy(pid);});
    chips.appendChild(c);
  });
  var other=document.createElement("button");other.type="button";other.className="quiz-chip";other.textContent=T("pOther");
  var orow=document.createElement("div");orow.className="quiz-other";orow.hidden=true;
  var inp=document.createElement("input");inp.className="quiz-input";inp.type="text";inp.placeholder=T("otherPh");
  var go=document.createElement("button");go.type="button";go.className="quiz-btn";go.textContent=T("tellMe");
  go.addEventListener("click",function(){
    var v=inp.value.trim();if(!v)return;
    var msg=T("otherPrefix")+v;
    closeCard();
    sendAsChat(msg);
  });
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();go.click();}});
  other.addEventListener("click",function(){orow.hidden=!orow.hidden;if(!orow.hidden)inp.focus();});
  orow.appendChild(inp);orow.appendChild(go);
  chips.appendChild(other);
  b.appendChild(chips);
  b.appendChild(orow);
  var hot=document.createElement("div");hot.className="quiz-hot";
  var hotT=document.createElement("div");hotT.className="quiz-hot-t";hotT.textContent=T("hotT");hot.appendChild(hotT);
  var hotChips=document.createElement("div");hotChips.className="quiz-chips";
  hotPick().forEach(function(q){
    var qc=document.createElement("button");qc.type="button";qc.className="quiz-chip";qc.textContent=q;
    qc.addEventListener("click",function(){closeCard();sendAsChat(q);});
    hotChips.appendChild(qc);
  });
  hot.appendChild(hotChips);
  b.appendChild(hot);
}
var QBANK={"youth-living-subsidy":{"zh":[{"id":"is_macao_youth","label":"是否为 18-45 周岁（含本数）的澳门特别行政区居民？","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（定义四）"},{"id":"degree","label":"最高学位或职称？","type":"choice","options":[{"value":"博士学位或副高级以上职称","label":"博士学位或副高级以上职称"},{"value":"硕士学位或中级职称","label":"硕士学位或中级职称"},{"value":"学士学位或助理级职称","label":"学士学位或助理级职称"},{"value":"均无","label":"均无"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"is_excluded_staff","label":"是否为党政机关在编人员、参公事业单位在编人员或参照党政机关职级核定的国企领导人员？","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（第二条）"},{"id":"path","label":"就业路径？","type":"choice","options":[{"value":"仅在合作区用人单位就业","label":"仅在合作区用人单位就业"},{"value":"在合作区及澳门实际就业","label":"在合作区及澳门实际就业"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"contract_years","label":"劳动合同累计年限（年，数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"working_days_hq","label":"每年在合作区工作天数（天，数字；仅 B 路径）","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十一条二-1）","showWhen":{"question":"path","value":"在合作区及澳门实际就业"}},{"id":"still_employed","label":"截至申请补贴之日，是否仍与用人单位存在劳动关系？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"still_paying","label":"截至申请补贴之日，是否仍在缴纳个人所得税和社会保险（B 路径为澳门社保基金供款及职业税）？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"installment","label":"申请第几笔补贴？","type":"choice","options":[{"value":"首次","label":"首次"},{"value":"第二笔","label":"第二笔"},{"value":"第三笔","label":"第三笔"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"months_paid","label":"连续缴纳个人所得税和社会保险的月数（数字；B 路径为澳门社保基金供款及职业税）","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"had_break","label":"缴纳期间是否因变换用人单位而中断过？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十二条）"},{"id":"break_months","label":"累计断缴月数（数字；无中断填 0）","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十二条）","showWhen":{"question":"had_break","value":true}}],"en":[{"id":"is_macao_youth","label":"Are you a Macao SAR resident aged 18–45 (inclusive)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（定义四）"},{"id":"degree","label":"Your highest degree or professional title?","type":"choice","options":[{"value":"博士学位或副高级以上职称","label":"Doctoral degree or senior professional title or above"},{"value":"硕士学位或中级职称","label":"Master's degree or intermediate professional title"},{"value":"学士学位或助理级职称","label":"Bachelor's degree or assistant professional title"},{"value":"均无","label":"None of the above"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"is_excluded_staff","label":"Are you on the establishment of a Party or government organ, a public institution managed by reference to the Civil Service Law, or a state-owned enterprise leader whose rank is determined by reference to Party/government ranks?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（第二条）"},{"id":"path","label":"Which employment path?","type":"choice","options":[{"value":"仅在合作区用人单位就业","label":"Employed only by an employer in the Cooperation Zone"},{"value":"在合作区及澳门实际就业","label":"Actually employed in both the Cooperation Zone and Macao"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"contract_years","label":"Total years of your labor contract(s) (number, in years)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"working_days_hq","label":"Days worked in the Cooperation Zone per year (number, in days; path B only)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十一条二-1）","showWhen":{"question":"path","value":"在合作区及澳门实际就业"}},{"id":"still_employed","label":"As of the subsidy application date, do you still have a labor relationship with the employer?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"still_paying","label":"As of the subsidy application date, are you still paying individual income tax and social insurance (for path B: Macao social security fund contributions and professional tax)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"installment","label":"Which installment are you applying for?","type":"choice","options":[{"value":"首次","label":"First installment"},{"value":"第二笔","label":"Second installment"},{"value":"第三笔","label":"Third installment"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"months_paid","label":"Months of continuous individual income tax and social insurance payments (number; for path B: Macao social security fund contributions and professional tax)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"had_break","label":"During the payment period, was there any interruption due to changing employers?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十二条）"},{"id":"break_months","label":"Total months of interruption (number; enter 0 if none)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十二条）","showWhen":{"question":"had_break","value":true}}],"ja":[{"id":"is_macao_youth","label":"18〜45歳（含む）のマカオ特別行政区居民ですか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（定义四）"},{"id":"degree","label":"最終学歴または職称は？","type":"choice","options":[{"value":"博士学位或副高级以上职称","label":"博士号または上級職称以上"},{"value":"硕士学位或中级职称","label":"修士号または中級職称"},{"value":"学士学位或助理级职称","label":"学士号または初級職称"},{"value":"均无","label":"いずれもなし"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"is_excluded_staff","label":"党政機関の編制内職員、公務員法に準じて管理される事業単位の編制内職員、または党政機関の職級に準じて核定される国有企業指導者ですか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（第二条）"},{"id":"path","label":"就業ルートは？","type":"choice","options":[{"value":"仅在合作区用人单位就业","label":"合作区の雇用単位でのみ就業"},{"value":"在合作区及澳门实际就业","label":"合作区とマカオの両方で実際に就業"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"contract_years","label":"労働契約の累計年数（数字・年）","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"working_days_hq","label":"合作区での年間勤務日数（数字・日。Bルートのみ）","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十一条二-1）","showWhen":{"question":"path","value":"在合作区及澳门实际就业"}},{"id":"still_employed","label":"補助金申請日時点で、雇用単位との労働関係はまだありますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"still_paying","label":"補助金申請日時点で、個人所得税と社会保険をまだ納付していますか（Bルートはマカオ社会保障基金供款と職業税）？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"installment","label":"何回目の補助金を申請しますか？","type":"choice","options":[{"value":"首次","label":"初回"},{"value":"第二笔","label":"2回目"},{"value":"第三笔","label":"3回目"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"months_paid","label":"個人所得税と社会保険の連続納付月数（数字。Bルートはマカオ社会保障基金供款と職業税）","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"had_break","label":"納付期間中、雇用単位の変更により中断したことはありますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十二条）"},{"id":"break_months","label":"累計中断月数（数字。中断なしは 0）","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十二条）","showWhen":{"question":"had_break","value":true}}],"pt":[{"id":"is_macao_youth","label":"Você é residente da RAEM com idade entre 18 e 45 anos (inclusive)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（定义四）"},{"id":"degree","label":"Seu maior grau acadêmico ou título profissional?","type":"choice","options":[{"value":"博士学位或副高级以上职称","label":"Doutorado ou título profissional sênior ou superior"},{"value":"硕士学位或中级职称","label":"Mestrado ou título profissional intermediário"},{"value":"学士学位或助理级职称","label":"Bacharelado ou título profissional assistente"},{"value":"均无","label":"Nenhum"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"is_excluded_staff","label":"Você integra o quadro de um órgão do Partido ou do governo, de uma instituição pública gerida por referência à Lei da Função Pública, ou é dirigente de empresa estatal cujo nível é definido por referência aos níveis do Partido/governo?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（第二条）"},{"id":"path","label":"Qual é o percurso de emprego?","type":"choice","options":[{"value":"仅在合作区用人单位就业","label":"Emprego apenas em empregador da Zona de Cooperação"},{"value":"在合作区及澳门实际就业","label":"Emprego efetivo tanto na Zona de Cooperação quanto em Macau"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"contract_years","label":"Anos acumulados de contrato de trabalho (número, em anos)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"working_days_hq","label":"Dias trabalhados na Zona de Cooperação por ano (número, em dias; apenas percurso B)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十一条二-1）","showWhen":{"question":"path","value":"在合作区及澳门实际就业"}},{"id":"still_employed","label":"Na data do pedido de subsídio, você ainda mantém vínculo laboral com o empregador?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"still_paying","label":"Na data do pedido de subsídio, você ainda paga imposto sobre o rendimento e seguro social (percurso B: contribuições ao Fundo de Segurança Social de Macau e imposto profissional)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"installment","label":"Qual parcela você está solicitando?","type":"choice","options":[{"value":"首次","label":"Primeira parcela"},{"value":"第二笔","label":"Segunda parcela"},{"value":"第三笔","label":"Terceira parcela"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"months_paid","label":"Meses consecutivos de pagamento de imposto sobre o rendimento e seguro social (número; percurso B: contribuições ao Fundo de Segurança Social de Macau e imposto profissional)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"had_break","label":"Durante o período de pagamento, houve alguma interrupção por mudança de empregador?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十二条）"},{"id":"break_months","label":"Meses acumulados de interrupção (número; 0 se nenhuma)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十二条）","showWhen":{"question":"had_break","value":true}}],"ko":[{"id":"is_macao_youth","label":"18~45세(포함) 마카오 특별행정구 주민입니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（定义四）"},{"id":"degree","label":"최종 학위 또는 직함은?","type":"choice","options":[{"value":"博士学位或副高级以上职称","label":"박사 학위 또는 고급 직함 이상"},{"value":"硕士学位或中级职称","label":"석사 학위 또는 중급 직함"},{"value":"学士学位或助理级职称","label":"학사 학위 또는 초급 직함"},{"value":"均无","label":"해당 없음"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"is_excluded_staff","label":"당·정부 기관 편제 내 직원, 공무원법에 준해 관리되는 사업단위 편제 내 직원, 또는 당·정부 기관 직급에 준해 핵정되는 국유기업 지도자입니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00608（第二条）"},{"id":"path","label":"취업 경로는?","type":"choice","options":[{"value":"仅在合作区用人单位就业","label":"합작구 고용단위에서만 취업"},{"value":"在合作区及澳门实际就业","label":"합작구와 마카오에서 모두 실제 취업"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"contract_years","label":"근로계약 누적 연수(숫자, 년)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"working_days_hq","label":"합작구 연간 근무 일수(숫자, 일; B 경로만)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十一条二-1）","showWhen":{"question":"path","value":"在合作区及澳门实际就业"}},{"id":"still_employed","label":"보조금 신청일 기준으로 고용단위와 근로관계가 아직 있습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"still_paying","label":"보조금 신청일 기준으로 개인소득세와 사회보험을 아직 납부하고 있습니까(B 경로는 마카오 사회보장기금 공금 및 직업세)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"installment","label":"몇 번째 보조금을 신청합니까?","type":"choice","options":[{"value":"首次","label":"최초"},{"value":"第二笔","label":"두 번째"},{"value":"第三笔","label":"세 번째"}],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"months_paid","label":"개인소득세와 사회보험 연속 납부 개월 수(숫자; B 경로는 마카오 사회보장기금 공금 및 직업세)","type":"number","options":[],"required":true,"helpCite":"chunk-00611（第十一条）"},{"id":"had_break","label":"납부 기간 중 고용단위 변경으로 중단된 적이 있습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00611（第十二条）"},{"id":"break_months","label":"누적 중단 개월 수(숫자; 중단 없음은 0)","type":"number","options":[],"required":false,"helpCite":"chunk-00611（第十二条）","showWhen":{"question":"had_break","value":true}}]},"macao-youth-startup":{"zh":[{"id":"registered_hq","label":"企业是否在合作区依法设立？","type":"bool","options":[],"required":true,"helpCite":"chunk-01230（定义三）"},{"id":"macao_share_pct","label":"澳门青年（18-45 周岁澳门居民）持股比例合计（%，数字）","type":"number","options":[],"required":true,"helpCite":"chunk-01230（定义二、三）"},{"id":"substantive_ops","label":"是否符合《横琴粤澳深度合作区企业实质性运营认定规则》规定的实质性运营条件？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条一）"},{"id":"on_blacklist","label":"申请／享受期间是否被列入企业经营异常名录、严重违法失信企业名单、失信被执行人名单、失联机构或异常经营机构名单？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条二）"},{"id":"commit_5y","label":"是否承诺入驻基地之日起 5 年内不迁出合作区、不改变在合作区的纳税义务？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条三）"},{"id":"in_base","label":"是否已入驻认定的澳门青年创新创业基地？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条、第十条）"},{"id":"months_in_base","label":"入驻基地实质性运营满几个月（数字）","type":"number","options":[],"required":true,"helpCite":"chunk-01232（第十条）"},{"id":"staff_on_payroll","label":"是否有与企业签订劳动合同、在合作区缴纳个人所得税、参加社会保险并且实际办公的员工？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条）"}],"en":[{"id":"registered_hq","label":"Is the enterprise legally established in the Cooperation Zone?","type":"bool","options":[],"required":true,"helpCite":"chunk-01230（定义三）"},{"id":"macao_share_pct","label":"Total shareholding percentage of Macao youth (Macao residents aged 18–45) (number, in %)","type":"number","options":[],"required":true,"helpCite":"chunk-01230（定义二、三）"},{"id":"substantive_ops","label":"Does it meet the substantive operation conditions under the Cooperation Zone's enterprise substantive operation recognition rules?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条一）"},{"id":"on_blacklist","label":"During the application/benefit period, has it been listed in the abnormal business operations list, the seriously illegal and dishonest enterprise list, the dishonest judgment debtor list, or as a lost-contact or abnormally operating institution?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条二）"},{"id":"commit_5y","label":"Do you commit not to move out of the Cooperation Zone and not to change your tax obligations in the Cooperation Zone within 5 years from the date of settling in the base?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条三）"},{"id":"in_base","label":"Has it settled in a recognized Macao youth innovation and entrepreneurship base?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条、第十条）"},{"id":"months_in_base","label":"How many months of substantive operation in the base have been completed (number)?","type":"number","options":[],"required":true,"helpCite":"chunk-01232（第十条）"},{"id":"staff_on_payroll","label":"Are there employees who have signed labor contracts with the enterprise, pay individual income tax in the Cooperation Zone, participate in social insurance, and actually work on site?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条）"}],"ja":[{"id":"registered_hq","label":"企業は合作区で法に基づき設立されていますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01230（定义三）"},{"id":"macao_share_pct","label":"マカオ青年（18〜45歳のマカオ居民）の合計持株比率（数字・％）","type":"number","options":[],"required":true,"helpCite":"chunk-01230（定义二、三）"},{"id":"substantive_ops","label":"『横琴粤澳深度合作区企業実質性運営認定規則』に定める実質性運営条件を満たしていますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条一）"},{"id":"on_blacklist","label":"申請・享受期間中、企業経営異常名簿、重大違法失信企業名簿、失信被執行人名簿、失聯機関または異常経営機関名簿に掲載されたことはありますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条二）"},{"id":"commit_5y","label":"基地入居の日から 5 年以内に合作区から移転せず、合作区における納税義務を変更しないことを約束しますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条三）"},{"id":"in_base","label":"認定されたマカオ青年イノベーション・起業基地に入居していますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条、第十条）"},{"id":"months_in_base","label":"基地での実質性運営は何か月満了しましたか（数字）？","type":"number","options":[],"required":true,"helpCite":"chunk-01232（第十条）"},{"id":"staff_on_payroll","label":"企業と労働契約を結び、合作区で個人所得税を納付し、社会保険に加入し、実際にオフィスで勤務する従業員はいますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条）"}],"pt":[{"id":"registered_hq","label":"A empresa está legalmente constituída na Zona de Cooperação?","type":"bool","options":[],"required":true,"helpCite":"chunk-01230（定义三）"},{"id":"macao_share_pct","label":"Percentual total de participação de jovens de Macau (residentes de Macau de 18 a 45 anos) (número, em %)","type":"number","options":[],"required":true,"helpCite":"chunk-01230（定义二、三）"},{"id":"substantive_ops","label":"Cumpre as condições de operação substantiva previstas nas regras de reconhecimento de operação substantiva de empresas da Zona de Cooperação?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条一）"},{"id":"on_blacklist","label":"Durante o período de candidatura/benefício, foi incluída na lista de operações comerciais anormais, na lista de empresas gravemente ilegais e desonestas, na lista de devedores desonestos, ou como instituição sem contato ou com operação anormal?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条二）"},{"id":"commit_5y","label":"Você se compromete a não se mudar da Zona de Cooperação nem alterar suas obrigações fiscais na Zona de Cooperação dentro de 5 anos a partir da data de instalação na base?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条三）"},{"id":"in_base","label":"Já se instalou em uma base reconhecida de inovação e empreendedorismo juvenil de Macau?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条、第十条）"},{"id":"months_in_base","label":"Quantos meses de operação substantiva na base foram concluídos (número)?","type":"number","options":[],"required":true,"helpCite":"chunk-01232（第十条）"},{"id":"staff_on_payroll","label":"Há funcionários com contrato de trabalho com a empresa, que pagam imposto sobre o rendimento na Zona de Cooperação, participam do seguro social e trabalham efetivamente no local?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条）"}],"ko":[{"id":"registered_hq","label":"기업이 합작구에 법에 따라 설립되었습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01230（定义三）"},{"id":"macao_share_pct","label":"마카오 청년(18~45세 마카오 주민) 합산 지분 비율(숫자, %)","type":"number","options":[],"required":true,"helpCite":"chunk-01230（定义二、三）"},{"id":"substantive_ops","label":"합작구 기업 실질적 운영 인정 규칙에 따른 실질적 운영 조건을 충족합니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条一）"},{"id":"on_blacklist","label":"신청/수혜 기간 중 기업 경영 이상 명부, 중대 위법 실신 기업 명부, 실신 피집행인 명부, 실련 기관 또는 이상 경영 기관 명부에 오른 적이 있습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条二）"},{"id":"commit_5y","label":"기지 입주일로부터 5년 이내에 합작구를 벗어나지 않고 합작구 내 납세 의무를 변경하지 않겠다고 약속합니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第七条三）"},{"id":"in_base","label":"인정된 마카오 청년 혁신 창업 기지에 입주했습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条、第十条）"},{"id":"months_in_base","label":"기지 실질적 운영 만 몇 개월(숫자)?","type":"number","options":[],"required":true,"helpCite":"chunk-01232（第十条）"},{"id":"staff_on_payroll","label":"기업과 근로계약을 체결하고 합작구에서 개인소득세를 납부하며 사회보험에 가입하고 실제로 근무하는 직원이 있습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-01232（第九条）"}]},"micro-drama-location":{"zh":[{"id":"is_drama_firm","label":"是否为开展微短剧剧本创作、拍摄、后期制作等业务的企业？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义三）"},{"id":"substantive_ops","label":"是否符合实质性运营认定规则？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"has_exclusion","label":"申请年度及上一年度是否存在以下任一情形：信用中国失信／经营异常／失信被执行人／失联／异常经营；听证范围行政处罚；人身伤害、财产损害或重大不良社会影响；拖欠应缴还财政性资金？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"location","label":"取景地？","type":"choice","options":[{"value":"合作区","label":"合作区"},{"value":"澳门","label":"澳门"}],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"spots","label":"取景处数（数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"seconds","label":"单部作品可识别为取景地地标／历史文化街区／旅游景点等外景的拍摄时长（秒，数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"fully_played","label":"作品是否已在优酷、爱奇艺、芒果 TV、腾讯视频、哔哩哔哩、抖音、快手等各大网络视听平台完整播放？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义五）、chunk-00603（第六条）"},{"id":"episodes","label":"实际包含取景地外景拍摄的剧集数量（数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"}],"en":[{"id":"is_drama_firm","label":"Is it an enterprise engaged in micro-drama scriptwriting, filming, post-production or similar business?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义三）"},{"id":"substantive_ops","label":"Does it meet the substantive operation recognition rules?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"has_exclusion","label":"In the application year or the previous year, did any of the following occur: dishonesty on Credit China / abnormal operations / dishonest judgment debtor / lost contact / abnormal operation; administrative penalty within hearing scope; personal injury, property damage or major adverse social impact; arrears of fiscal funds due?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"location","label":"Where was it filmed?","type":"choice","options":[{"value":"合作区","label":"Cooperation Zone"},{"value":"澳门","label":"Macao"}],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"spots","label":"Number of filming locations (number)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"seconds","label":"Seconds of footage in a single work identifiably showing landmarks, historic/cultural streets, tourist attractions or other exteriors of the filming location (number, in seconds)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"fully_played","label":"Has the work been fully played on major online audio-visual platforms (Youku, iQIYI, Mango TV, Tencent Video, Bilibili, Douyin, Kuaishou, etc.)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义五）、chunk-00603（第六条）"},{"id":"episodes","label":"Number of episodes actually containing exterior footage of the filming location (number)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"}],"ja":[{"id":"is_drama_firm","label":"マイクロドラマの脚本制作・撮影・ポストプロダクション等の事業を行う企業ですか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义三）"},{"id":"substantive_ops","label":"実質性運営認定規則を満たしていますか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"has_exclusion","label":"申請年度または前年度に、次の一つでもありましたか：信用中国での失信／経営異常／失信被執行人／失聯／異常経営、聴聞範囲の行政処罰、人身傷害・財産損害または重大な不良社会影響、返還すべき財政資金の滞納？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"location","label":"ロケ地は？","type":"choice","options":[{"value":"合作区","label":"合作区"},{"value":"澳门","label":"マカオ"}],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"spots","label":"ロケ地の数（数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"seconds","label":"単一作品において、ロケ地のランドマーク／歴史文化街区／観光スポット等の外景と識別できる撮影時間（数字・秒）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"fully_played","label":"作品は Youku、愛奇芸、芒果 TV、騰訊視頻、哔哩哔哩、抖音、快手など主要なオンライン視聴プラットフォームで完全に播放されましたか？","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义五）、chunk-00603（第六条）"},{"id":"episodes","label":"ロケ地の外景撮影を実際に含むエピソード数（数字）","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"}],"pt":[{"id":"is_drama_firm","label":"É uma empresa que atua em roteiro, filmagem, pós-produção ou negócios similares de microdramas?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义三）"},{"id":"substantive_ops","label":"Cumpre as regras de reconhecimento de operação substantiva?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"has_exclusion","label":"No ano da candidatura ou no ano anterior, ocorreu alguma das seguintes situações: desonestidade no Credit China / operação anormal / devedor desonesto / perda de contato / operação anormal; sanção administrativa no âmbito de audiência; lesão corporal, dano patrimonial ou grande impacto social negativo; atraso em fundos fiscais devidos?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"location","label":"Onde foi filmado?","type":"choice","options":[{"value":"合作区","label":"Zona de Cooperação"},{"value":"澳门","label":"Macau"}],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"spots","label":"Número de locais de filmagem (número)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"seconds","label":"Segundos de filmagem em uma única obra identificáveis como marcos, ruas históricas/culturais, atrações turísticas ou outros exteriores do local de filmagem (número, em segundos)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"fully_played","label":"A obra foi totalmente exibida nas principais plataformas audiovisuais online (Youku, iQIYI, Mango TV, Tencent Video, Bilibili, Douyin, Kuaishou etc.)?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义五）、chunk-00603（第六条）"},{"id":"episodes","label":"Número de episódios que efetivamente contêm filmagem externa do local de filmagem (número)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"}],"ko":[{"id":"is_drama_firm","label":"마이크로 드라마 각본 창작, 촬영, 후기 제작 등 업무를 수행하는 기업입니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义三）"},{"id":"substantive_ops","label":"실질적 운영 인정 규칙을 충족합니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"has_exclusion","label":"신청 연도 및 전 연도에 다음 중 하나라도 있었습니까? 신용중국 실신/경영 이상/실신 피집행인/실련/이상 경영, 청문 범위 행정처벌, 인신 상해·재산 손해 또는 중대한 불량 사회 영향, 납부해야 할 재정 자금 체납?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（第三条）"},{"id":"location","label":"촬영지는?","type":"choice","options":[{"value":"合作区","label":"합작구"},{"value":"澳门","label":"마카오"}],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"spots","label":"촬영지 수(숫자)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"seconds","label":"단일 작품에서 촬영지 랜드마크/역사문화 거리/관광지 등 외경으로 식별 가능한 촬영 시간(숫자, 초)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"},{"id":"fully_played","label":"작품이 유쿠, 아이치이, 망고 TV, 텐센트 비디오, 빌리빌리, 더우인, 콰이서우 등 주요 온라인 시청각 플랫폼에서 완전히 재생되었습니까?","type":"bool","options":[],"required":true,"helpCite":"chunk-00602（定义五）、chunk-00603（第六条）"},{"id":"episodes","label":"촬영지 외경 촬영을 실제로 포함한 에피소드 수(숫자)","type":"number","options":[],"required":true,"helpCite":"chunk-00603（第六条）"}]}};
function bankQuestions(pid){
  var b=QBANK[pid];if(!b)return null;
  var qs=b[lang()]||b.zh||null;
  return (qs&&qs.length)?qs:null;
}
function applyQuestions(pid,qs){
  if(!card||card.policy!==pid)return;
  card.questions=qs||[];
  card.answers={};card.invalid={};card.prefilled={};
  var pf=prefillFor(card.questions);
  Object.keys(pf).forEach(function(k){card.answers[k]=pf[k];card.prefilled[k]=true;});
  var draft=loadDraft();
  if(draft&&draft.policy===pid&&draft.answers){
    Object.keys(draft.answers).forEach(function(k){card.answers[k]=draft.answers[k];delete card.prefilled[k];});
  }
  renderForm();
}
function selectPolicy(pid){
  if(!card)return;
  card.policy=pid;card.state="loading";setSub("");
  if(window.__capyQuizPolicyTitle)window.__capyQuizPolicyTitle(T(PNAME[pid])+T("eligSuffix"));
  card.body.innerHTML='<div class="quiz-loading">'+esc(T("loading"))+"</div>";
  var settled=false;
  var useBank=function(){
    if(settled)return false;
    var qs=bankQuestions(pid);
    if(!qs)return false;
    settled=true;
    applyQuestions(pid,qs);
    return true;
  };
  var timer=setTimeout(function(){useBank();},6000);
  fetch(API+"/api/check-questions?policy="+encodeURIComponent(pid)+"&lang="+encodeURIComponent(lang()))
    .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
    .then(function(d){
      if(settled)return;
      settled=true;clearTimeout(timer);
      applyQuestions(pid,(d&&d.questions)||[]);
    })
    .catch(function(){
      if(settled)return;
      clearTimeout(timer);
      if(useBank())return;
      if(!card||card.policy!==pid)return;
      card.state="error";setSub("");
      card.body.innerHTML="";
      var a=document.createElement("div");a.className="quiz-alert";a.textContent=T("loadFail");
      var r=document.createElement("button");r.type="button";r.className="quiz-btn";r.textContent=T("retry");
      r.addEventListener("click",function(){selectPolicy(pid);});
      var u=document.createElement("button");u.type="button";u.className="quiz-btn ghost";u.textContent=T("useChat");
      u.addEventListener("click",function(){closeCard();sendAsChat(T("otherPrefix")+T(PNAME[pid]));});
      a.appendChild(document.createElement("br"));a.appendChild(r);a.appendChild(u);
      card.body.appendChild(a);
    });
}
function prefillFor(questions){
  var out={},m=msgsEl();if(!m)return out;
  var has=function(id){return questions.some(function(q){return q.id===id;});};
  var nodes=m.querySelectorAll(".msg.user .msg-body"),texts=[];
  for(var i=0;i<nodes.length;i++)texts.push(nodes[i].textContent||"");
  var all=texts.join("\n");
  if(has("is_macao_youth")&&/我是澳门(人|居民)|本人是澳门/.test(all))out.is_macao_youth=true;
  if(has("degree")){
    if(/博士/.test(all))out.degree="博士学位或副高级以上职称";
    else if(/硕士/.test(all))out.degree="硕士学位或中级职称";
    else if(/学士|本科/.test(all))out.degree="学士学位或助理级职称";
  }
  if(has("months_paid")){
    var mm=/社保[^0-9]{0,8}(\d{1,3})\s*个?月/.exec(all)||/(\d{1,3})\s*个?月[^。]{0,4}社保/.exec(all);
    if(mm)out.months_paid=parseInt(mm[1],10);
  }
  if(has("macao_share_pct")){
    var ms=/持股\s*(\d{1,3})\s*%|占股\s*(\d{1,3})\s*%/.exec(all);
    if(ms)out.macao_share_pct=parseInt(ms[1]||ms[2],10);
  }
  return out;
}
function isVisible(q){
  if(!q.showWhen)return true;
  return card.answers[q.showWhen.question]===q.showWhen.value;
}
function renderForm(){
  if(!card)return;
  card.state="form";setSub(card.questions.length+" "+T("subQ"));
  var b=card.body;b.innerHTML="";card.qnodes={};
  var head=document.createElement("div");head.className="quiz-hint";
  head.innerHTML="<strong></strong> ";
  head.querySelector("strong").textContent=T(PNAME[card.policy]);
  var ch=document.createElement("button");ch.type="button";ch.className="quiz-change";ch.textContent=T("change");
  ch.addEventListener("click",function(){saveDraft();renderPick();});
  head.appendChild(ch);b.appendChild(head);
  card.questions.forEach(function(q){b.appendChild(buildQuestion(q));});
  var alert=document.createElement("div");alert.className="quiz-alert";alert.hidden=true;card.alertEl=alert;b.appendChild(alert);
  var foot=document.createElement("div");foot.className="quiz-foot";
  var prog=document.createElement("span");prog.className="quiz-prog";card.progEl=prog;
  var sub=document.createElement("button");sub.type="button";sub.className="quiz-btn";sub.textContent=T("submit");card.submitBtn=sub;
  sub.addEventListener("click",submitQuiz);
  foot.appendChild(prog);foot.appendChild(sub);b.appendChild(foot);
  refreshVisibility();updateProgress();
}
function buildQuestion(q){
  var wrap=document.createElement("div");wrap.className="quiz-q";
  var lab=document.createElement("div");lab.className="quiz-q-label";lab.textContent=hideChunks(q.label||q.id);
  if(q.helpCite){var hc=hideChunks(q.helpCite);if(hc){var c=document.createElement("span");c.className="quiz-q-cite";c.textContent=hc;lab.appendChild(c);}}
  wrap.appendChild(lab);
  var ctl=document.createElement("div");ctl.className="quiz-q-ctl";
  var node={wrap:wrap,q:q};
  if(q.type==="choice"){
    var chips=document.createElement("div");chips.className="quiz-chips";
    (q.options||[]).forEach(function(opt){
      var btn=document.createElement("button");btn.type="button";btn.className="quiz-chip";btn.textContent=hideChunks(opt.label);
      if(card.answers[q.id]===opt.value)btn.classList.add("on");
      btn.addEventListener("click",function(){
        card.answers[q.id]=opt.value;
        var bs=chips.querySelectorAll(".quiz-chip");
        for(var i=0;i<bs.length;i++)bs[i].classList.remove("on");
        btn.classList.add("on");
        afterChange();
      });
      chips.appendChild(btn);
    });
    ctl.appendChild(chips);
  }else if(q.type==="bool"){
    var row=document.createElement("div");row.className="quiz-bools";
    [[true,T("yes")],[false,T("no")]].forEach(function(pair){
      var btn=document.createElement("button");btn.type="button";btn.className="quiz-bool";btn.textContent=pair[1];
      if(card.answers[q.id]===pair[0])btn.classList.add("on");
      btn.addEventListener("click",function(){
        card.answers[q.id]=pair[0];
        var bs=row.querySelectorAll(".quiz-bool");
        for(var i=0;i<bs.length;i++)bs[i].classList.remove("on");
        btn.classList.add("on");
        afterChange();
      });
      row.appendChild(btn);
    });
    ctl.appendChild(row);
  }else{
    var nrow=document.createElement("div");nrow.className="quiz-numrow";
    var inp=document.createElement("input");inp.className="quiz-num";inp.type="number";inp.min="0";inp.inputMode="decimal";
    if(card.answers[q.id]!==undefined&&card.answers[q.id]!==null)inp.value=card.answers[q.id];
    inp.addEventListener("input",function(){
      var raw=inp.value.trim();
      if(raw===""){delete card.answers[q.id];delete card.invalid[q.id];}
      else{
        var v=Number(raw);
        if(!isFinite(v)||v<0){card.invalid[q.id]=T("errNum");delete card.answers[q.id];}
        else if(q.id==="macao_share_pct"&&v>100){card.invalid[q.id]=T("errPct");delete card.answers[q.id];}
        else{card.answers[q.id]=v;delete card.invalid[q.id];}
      }
      showErr(node);afterChange();
    });
    nrow.appendChild(inp);
    var uk=UNITK[q.id];
    if(uk&&T(uk)){var u=document.createElement("span");u.className="quiz-unit";u.textContent=T(uk);nrow.appendChild(u);}
    ctl.appendChild(nrow);node.input=inp;
  }
  wrap.appendChild(ctl);
  if(card.prefilled[q.id]){
    var nt=document.createElement("div");nt.className="quiz-note";nt.textContent=T("prefilled");wrap.appendChild(nt);
  }
  var err=document.createElement("div");err.className="quiz-err";err.hidden=true;node.errEl=err;wrap.appendChild(err);
  card.qnodes[q.id]=node;
  return wrap;
}
function showErr(node){
  if(!node||!node.errEl)return;
  var msg=card.invalid[node.q.id];
  node.errEl.textContent=msg||"";node.errEl.hidden=!msg;
}
function refreshVisibility(){
  if(!card||!card.qnodes)return;
  card.questions.forEach(function(q){
    var n=card.qnodes[q.id];if(n)n.wrap.style.display=isVisible(q)?"":"none";
  });
}
function progress(){
  var total=0,done=0;
  card.questions.forEach(function(q){
    if(!isVisible(q))return;
    if(q.required){total++;if(card.answers[q.id]!==undefined&&card.answers[q.id]!==null&&!card.invalid[q.id])done++;}
  });
  return{total:total,done:done};
}
function updateProgress(){
  if(!card||!card.progEl)return;
  var p=progress(),bad=Object.keys(card.invalid).length>0;
  card.progEl.textContent=T("filled")(p.done,p.total)+(p.done<p.total?" · "+T("remain")(p.total-p.done):" · "+T("allDone"));
  card.submitBtn.disabled=!(p.done>=p.total&&!bad);
}
function afterChange(){refreshVisibility();updateProgress();saveDraft();}
function quizPayload(){
  var payload={};
  card.questions.forEach(function(q){
    if(isVisible(q)&&card.answers[q.id]!==undefined&&card.answers[q.id]!==null)payload[q.id]=card.answers[q.id];
  });
  if(card.answers.had_break===false&&card.questions.some(function(q){return q.id==="break_months";})&&payload.break_months===undefined)payload.break_months=0;
  return payload;
}
function qFetch(url,opts,ms){
  if(typeof AbortController==="undefined")return fetch(url,opts||undefined);
  var ctl=new AbortController();
  var o={};for(var k in opts||{})o[k]=opts[k];o.signal=ctl.signal;
  var tm=setTimeout(function(){ctl.abort();},ms);
  return fetch(url,o).then(function(r){clearTimeout(tm);return r;},function(e){clearTimeout(tm);throw e;});
}
function postCheck(pid,payload){
  var body=JSON.stringify({policy:pid,answers:payload,lang:lang()});
  var attempt=function(n){
    return qFetch(API+"/api/check",{method:"POST",headers:{"Content-Type":"application/json"},body:body},12000)
      .then(function(r){
        if(!r.ok){var he=new Error("HTTP "+r.status);he.kind="http";he.status=r.status;throw he;}
        return r.json();
      })
      .catch(function(e){
        var kind=e&&e.kind?e.kind:((e&&e.name==="AbortError")?"timeout":"net");
        var retryable=kind==="net"||kind==="timeout"||(kind==="http"&&(e.status>=500||e.status===429));
        if(retryable&&n<2){
          if(card&&card.state==="form"&&card.policy===pid&&card.submitBtn)card.submitBtn.textContent=T("retrying");
          return new Promise(function(res){setTimeout(res,n===0?1200:2500);}).then(function(){return attempt(n+1);});
        }
        var out=new Error(kind);out.kind=kind;out.status=e&&e.status;throw out;
      });
  };
  return attempt(0);
}
function fetchKit(pid){
  return qFetch(API+"/api/policy-kit?policy="+encodeURIComponent(pid)+"&lang="+encodeURIComponent(lang()),null,10000)
    .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
    .catch(function(){return null;});
}
function submitFailMsg(err){
  if(err&&err.kind==="http")return T("submitHttp")(err.status||"");
  if(err&&err.kind==="timeout")return T("submitTimeout");
  if(err&&err.kind==="net")return T("submitNet");
  return T("submitFail");
}
function showSubmitFail(err,pid){
  if(!card)return;
  if(card.submitBtn){card.submitBtn.disabled=false;card.submitBtn.textContent=T("submit");}
  saveDraft();
  if(!card.alertEl)return;
  var a=card.alertEl;
  a.textContent=submitFailMsg(err);
  var u=document.createElement("button");u.type="button";u.className="quiz-btn ghost";u.textContent=T("useChat");
  u.addEventListener("click",function(){closeCard();sendAsChat(T("otherPrefix")+T(PNAME[pid]));});
  a.appendChild(document.createElement("br"));a.appendChild(u);
  a.hidden=false;
  if(a.scrollIntoView){try{a.scrollIntoView({block:"nearest",behavior:"smooth"});}catch(e){}}
}
function submitQuiz(){
  if(!card||card.state!=="form")return;
  var payload=quizPayload();
  card.submitBtn.disabled=true;card.submitBtn.textContent=T("submitting");
  if(card.alertEl)card.alertEl.hidden=true;
  var pid=card.policy;
  var checkP=postCheck(pid,payload);
  var kitP=fetchKit(pid);
  Promise.all([checkP,kitP]).then(function(res){
    if(!card||card.policy!==pid)return;
    card.result=res[0];card.kit=res[1];card.kitErr=!res[1];
    clearDraft();
    renderResult(true);
  }).catch(function(err){
    if(!card||card.policy!==pid)return;
    showSubmitFail(err,pid);
  });
}
function refetchResult(){
  if(!card||!card.policy||!card.answers)return;
  var payload=quizPayload();
  var pid=card.policy;
  var checkP=postCheck(pid,payload);
  var kitP=fetchKit(pid);
  Promise.all([checkP,kitP]).then(function(res){
    if(!card||card.policy!==pid)return;
    card.result=res[0];card.kit=res[1];card.kitErr=!res[1];
    renderResult();
  }).catch(function(){
    if(!card||card.policy!==pid)return;
    renderResult();
  });
}
function renderResult(fresh){
  if(!card||!card.result)return;
  var c=card;
  c.state="result";setSub("");
  renderSummary(c);
  var rel=c.resultEl;
  if(fresh||!rel){
    rel=document.createElement("div");
    rel.className="msg quiz-card quiz-result";
    rel.innerHTML='<div class="quiz-body"></div>';
    c.resultEl=rel;
    var mm=msgsEl();if(mm)mm.appendChild(rel);
  }
  fillResult(c,rel.querySelector(".quiz-body"));
  if(fresh&&rel.scrollIntoView){
    try{rel.scrollIntoView({block:"start",behavior:"smooth"});}catch(e){try{rel.scrollIntoView();}catch(e2){}}
  }
}
function renderSummary(c){
  var b=c.body;if(!b)return;b.innerHTML="";
  var row=document.createElement("div");row.className="quiz-summary";
  var nm=document.createElement("span");nm.className="quiz-summary-name";nm.textContent=T(PNAME[c.policy]);
  var dn=document.createElement("span");dn.className="quiz-summary-done";dn.textContent=T("submitted");
  var eb=document.createElement("button");eb.type="button";eb.className="quiz-change";eb.textContent=T("edit");
  eb.addEventListener("click",function(){
    if(card!==c)return;
    saveDraft();
    renderForm();
    if(c.el&&c.el.scrollIntoView){try{c.el.scrollIntoView({block:"start",behavior:"smooth"});}catch(e){}}
  });
  row.appendChild(nm);row.appendChild(dn);row.appendChild(eb);
  b.appendChild(row);
}
function fillResult(c,b){
  closePolicyDetail(c);
  var r=c.result;
  var v=document.createElement("div");
  var cls=r.verdict==="可申"?"ok":(r.verdict==="差一项"?"warn":"no");
  var vtxt=r.verdict==="可申"?T("vOk"):(r.verdict==="差一项"?T("vNear"):T("vNo"));
  v.innerHTML='<div class="quiz-verdict '+cls+'"></div>';
  v.querySelector(".quiz-verdict").textContent=vtxt;
  if(r.note){var vn=document.createElement("div");vn.className="quiz-vnote";vn.textContent=hideChunks(r.note);v.appendChild(vn);}
  b.appendChild(v);
  if(r.amount&&r.amount.text){
    var am=document.createElement("div");am.className="quiz-amount";am.textContent=T("amount")+"："+hideChunks(r.amount.text);b.appendChild(am);
  }
  if(r.benefits&&r.benefits.length){
    var sec=mkSec(T("benefitsT")),ul=mkList();
    r.benefits.forEach(function(bf){
      var li=document.createElement("li");
      var tx=document.createElement("span");
      tx.innerHTML="<span></span> <span class=\"quiz-fit \"></span>";
      tx.querySelector("span").textContent=hideChunks(bf.name);
      var f=tx.querySelector(".quiz-fit");
      f.classList.add(bf.eligible?"y":"n");f.textContent=bf.eligible?T("fit"):T("unfit");
      li.appendChild(tx);
      if(bf.missing&&bf.missing.length){var s=document.createElement("span");s.className="quiz-li-sub";s.textContent=hideChunks(bf.missing.join("；"));li.appendChild(s);}
      ul.appendChild(li);
    });
    sec.appendChild(ul);b.appendChild(sec);
  }
  if(r.missing&&r.missing.length){
    var sec2=mkSec(T("missingT")),ul2=mkList();
    r.missing.forEach(function(ms){
      var li=document.createElement("li");
      var tx=document.createElement("span");tx.textContent=hideChunks(ms.label);
      if(ms.cite){var mc=hideChunks(ms.cite);if(mc){var c=document.createElement("span");c.className="quiz-li-cite";c.textContent=mc;tx.appendChild(c);}}
      li.appendChild(tx);ul2.appendChild(li);
    });
    sec2.appendChild(ul2);b.appendChild(sec2);
  }
  var basis=document.createElement("div");basis.className="quiz-plain";
  basis.textContent=T("basisT")+"："+docDisplay(r.doc)+(r.docCite?"· "+hideChunks(r.docCite):"");
  var sec3=mkSec("");sec3.appendChild(basis);
  var tmap=collectTargets(r);
  var merged=[],mseen={};
  (r.sources||[]).forEach(function(s){
    if(!s||!s.quote)return;
    var cm=/chunk-\d+/.exec(s.cite||"");
    var key=cm?cm[0]:("src"+merged.length);
    if(mseen[key])return;
    mseen[key]=1;
    merged.push({s:s,chunk:cm?cm[0]:null});
  });
  merged.forEach(function(en){
    en.targets=en.chunk?tmap[en.chunk]:null;
    en.label=quoteLabelFor(en.s,en.targets);
    sec3.appendChild(buildQuote(en.s,en.targets,en.label));
  });
  if(merged.length){
    var rel=document.createElement("div");rel.className="quiz-rel";
    var rt=document.createElement("div");rt.className="quiz-rel-t";rt.textContent=T("relT");rel.appendChild(rt);
    merged.forEach(function(en){
      var row=document.createElement("button");row.type="button";row.className="quiz-rel-row";
      var nm=document.createElement("span");nm.className="quiz-rel-name";nm.textContent=en.label||docDisplay(en.s.doc);
      var act=document.createElement("span");act.className="quiz-rel-act";act.textContent=T("relFull");
      row.appendChild(nm);row.appendChild(act);
      row.addEventListener("click",function(){openPolicyDetail(c,en.s,en.targets,en.label);});
      rel.appendChild(row);
    });
    sec3.appendChild(rel);
  }
  b.appendChild(sec3);
  var kit=c.kit;
  var sec4=mkSec(T("materialsT"));
  if(c.kitErr||!kit){
    var kf=document.createElement("div");kf.className="quiz-plain";kf.textContent=T("kitFail");sec4.appendChild(kf);
  }else if((kit.items&&kit.items.length)||(kit.items_rent&&kit.items_rent.length)){
    var kitChecks=loadKitChecks(c.policy);
    var kitBoxes=[];
    var kitCount=null;
    var updKitCount=function(){
      if(!kitCount)return;
      var done=0;for(var i=0;i<kitBoxes.length;i++)if(kitBoxes[i].checked)done++;
      kitCount.textContent=T("kitReady")(done,kitBoxes.length);
    };
    var mkCheckItem=function(it,prefix){
      var li=document.createElement("li");
      var mk=document.createElement("input");mk.type="checkbox";mk.className="quiz-check";
      var key=prefix+(it.name||"");
      mk.checked=!!kitChecks[key];
      mk.addEventListener("change",function(){kitChecks[key]=mk.checked;saveKitChecks(c.policy,kitChecks);updKitCount();});
      var tx=document.createElement("span");tx.textContent=hideChunks(it.name||"");
      if(it.copies||it.cite){var sub2=[it.copies?hideChunks(it.copies):"",it.cite?hideChunks(it.cite):""].filter(Boolean).join(" · ");if(sub2){var s=document.createElement("span");s.className="quiz-li-sub";s.textContent=sub2;tx.appendChild(s);}}
      li.appendChild(mk);li.appendChild(tx);kitBoxes.push(mk);
      return li;
    };
    if(kit.items&&kit.items.length){
      var ul3=mkList();
      kit.items.forEach(function(it){ul3.appendChild(mkCheckItem(it,""));});
      sec4.appendChild(ul3);
    }
    if(kit.items_rent&&kit.items_rent.length){
      var rentT=document.createElement("div");rentT.className="quiz-rent-t";rentT.textContent=T("rentT");sec4.appendChild(rentT);
      var ulr=mkList();
      kit.items_rent.forEach(function(it){ulr.appendChild(mkCheckItem(it,"rent:"));});
      sec4.appendChild(ulr);
    }
    kitCount=document.createElement("div");kitCount.className="quiz-plain quiz-kit-count";sec4.appendChild(kitCount);updKitCount();
    if(kit.items_note){var nt=document.createElement("div");nt.className="quiz-plain";nt.textContent=hideChunks(kit.items_note);sec4.appendChild(nt);}
  }else if(kit.items_note){
    var nt2=document.createElement("div");nt2.className="quiz-plain";nt2.textContent=hideChunks(kit.items_note);sec4.appendChild(nt2);
  }
  if(kit&&!c.kitErr){
    if(kit.window){var wline=document.createElement("div");wline.className="quiz-plain";wline.textContent=T("windowT")+"："+hideChunks(kit.window);sec4.appendChild(wline);}
    else if(kit.window_note){var wline2=document.createElement("div");wline2.className="quiz-plain";wline2.textContent=T("windowT")+"："+hideChunks(String(kit.window_note).replace(/^待人工补[：:]\s*/,""));sec4.appendChild(wline2);}
    if(kit.validity){var vline=document.createElement("div");vline.className="quiz-plain";vline.textContent=T("validityT")+"："+hideChunks(kit.validity);sec4.appendChild(vline);}
    var pline=document.createElement("div");pline.className="quiz-plain";
    if(kit.portal&&kit.portal.url){
      pline.innerHTML=esc(T("portalT"))+"：";
      var a=document.createElement("a");a.href=kit.portal.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=hideChunks(kit.portal.name||kit.portal.url);
      pline.appendChild(a);
    }else{
      pline.textContent=T("portalT")+"："+(kit.portal&&kit.portal.name?hideChunks(kit.portal.name)+" · ":"")+hideChunks(kit.portal_note||T("portalPending"));
    }
    sec4.appendChild(pline);
  }
  b.appendChild(sec4);
  var sec5=mkSec(T("subT"));
  var subWrap=document.createElement("div");subWrap.className="quiz-subrow";
  if(c.subDone){
    var ok=document.createElement("div");ok.className="quiz-plain";ok.textContent=c.subMsg||T("subOk");subWrap.appendChild(ok);
    if(c.subId){
      var rt=document.createElement("div");rt.className="quiz-plain";rt.textContent=T("reportT");subWrap.appendChild(rt);
      var rsel=document.createElement("select");rsel.className="quiz-input";
      [["已申报","repSubmitted"],["批了","repApproved"],["被拒","repRejected"],["已放弃","repAbandoned"]].forEach(function(pair){
        var op=document.createElement("option");op.value=pair[0];op.textContent=T(pair[1]);rsel.appendChild(op);
      });
      subWrap.appendChild(rsel);
      var rin=document.createElement("input");rin.className="quiz-input";rin.type="text";rin.placeholder=T("repReasonPh");subWrap.appendChild(rin);
      var rbtn=document.createElement("button");rbtn.type="button";rbtn.className="quiz-btn";rbtn.textContent=T("repBtn");subWrap.appendChild(rbtn);
      var rerr=document.createElement("div");rerr.className="quiz-err";rerr.hidden=true;subWrap.appendChild(rerr);
      rbtn.addEventListener("click",function(){
        rbtn.disabled=true;
        var rbody={id:c.subId,status:rsel.value};
        var rv=rin.value.trim();
        if(rv)rbody.reason=rv;
        fetch(API+"/api/sub-report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rbody)})
          .then(function(r){return r.json().then(function(d){if(!r.ok)throw (d&&d.error)||null;return d;});})
          .then(function(){rerr.textContent=T("repOk");rerr.hidden=false;rbtn.disabled=false;})
          .catch(function(e){rerr.textContent=(typeof e==="string"&&e)?e:T("repFail");rerr.hidden=false;rbtn.disabled=false;});
      });
    }
  }else{
    var seg=document.createElement("div");seg.className="quiz-seg";
    var chans=[["email",T("chanEmail"),false],["whatsapp",T("chanWa"),true],["wechat",T("chanWx"),true]];
    var chanNote=document.createElement("div");chanNote.className="quiz-chan-note";chanNote.hidden=true;
    var inp=document.createElement("input");inp.className="quiz-input";inp.type="text";inp.placeholder=T("subPhEmail");
    var syncChan=function(){
      inp.placeholder=c.subChan==="wechat"?T("subPhWx"):T("subPhEmail");
      if(c.subChan==="wechat"){chanNote.textContent=T("chanWxNote");chanNote.hidden=false;}
      else chanNote.hidden=true;
    };
    chans.forEach(function(pair){
      var btn=document.createElement("button");btn.type="button";btn.textContent=pair[1];
      if(pair[2]){
        var off=document.createElement("span");off.className="quiz-off-tag";off.textContent=T("chanOff");btn.appendChild(off);
      }
      if(pair[0]==="whatsapp"){btn.disabled=true;btn.classList.add("off");}
      if(c.subChan===pair[0])btn.classList.add("on");
      btn.addEventListener("click",function(){
        if(btn.disabled)return;
        c.subChan=pair[0];
        var bs=seg.querySelectorAll("button");for(var i=0;i<bs.length;i++)bs[i].classList.remove("on");
        btn.classList.add("on");
        syncChan();
      });
      seg.appendChild(btn);
    });
    var sform=document.createElement("div");sform.className="quiz-subform";
    var sbtn=document.createElement("button");sbtn.type="button";sbtn.className="quiz-btn";sbtn.textContent=T("subBtn");
    var serr=document.createElement("div");serr.className="quiz-err";serr.hidden=true;
    sbtn.addEventListener("click",function(){
      var v=inp.value.trim();if(!v)return;
      var contacts={};
      if(c.subChan==="email")contacts.email=v;
      else contacts.wechat_openid=v;
      var chanUsed=c.subChan;
      var snap={verdict:r.verdict||"",missing:(r.missing||[]).map(function(ms){return ms.label||"";}),amount:(r.amount&&r.amount.text)||""};
      var sbody={policy:c.policy,contacts:contacts,verdict_snapshot:snap,window_start:(kit&&kit.window_start)||null,window_end:(kit&&kit.window_end)||null,deadline:(kit&&kit.deadline)||null};
      sbtn.disabled=true;
      fetch(API+"/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(sbody)})
        .then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error((d&&d.error)||"HTTP "+r.status);return d;});})
        .then(function(d){
          c.subId=d&&d.id;
          if(chanUsed==="wechat")c.subMsg=T("subWxOk");
          else if(d&&d.has_window_dates===false)c.subMsg=T("subOkNoWin");
          else c.subMsg=T("subOk");
          c.subDone=true;refreshResult(c);
        })
        .catch(function(e){sbtn.disabled=false;serr.textContent=(e&&e.message)||T("subFail");serr.hidden=false;});
    });
    sform.appendChild(inp);sform.appendChild(sbtn);
    subWrap.appendChild(seg);subWrap.appendChild(chanNote);subWrap.appendChild(sform);subWrap.appendChild(serr);
    syncChan();
  }
  sec5.appendChild(subWrap);b.appendChild(sec5);
  if(kit&&kit.agencies&&kit.agencies.length){
    var sec6=mkSec(T("agT"));
    var agRows=0;
    kit.agencies.forEach(function(ag){
      if(!ag||!ag.name)return;
      agRows++;
      var row=document.createElement("div");row.className="quiz-agency";
      var nm=document.createElement("div");nm.className="quiz-agency-name";nm.textContent=hideChunks(ag.name);
      row.appendChild(nm);
      var meta=[];
      if(ag.specialty)meta.push(hideChunks(ag.specialty));
      if(ag.policies)meta.push(hideChunks(ag.policies));
      if(ag.contact)meta.push(hideChunks(ag.contact));
      if(meta.length){var md=document.createElement("div");md.className="quiz-li-sub";md.textContent=meta.join(" · ");row.appendChild(md);}
      sec6.appendChild(row);
    });
    if(agRows){
      var agn=document.createElement("div");agn.className="quiz-plain";agn.textContent=T("agNote");sec6.appendChild(agn);
      b.appendChild(sec6);
    }
  }
  var dis=document.createElement("div");dis.className="quiz-disclaimer";dis.textContent=T("disclaimer");b.appendChild(dis);
  scrubChunks(b);
  var cprow=document.createElement("div");cprow.className="msg-actions";
  var cpbtn=document.createElement("button");cpbtn.type="button";cpbtn.className="ma-btn ma-copy";
  cpbtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  cpbtn.setAttribute("aria-label",T("actCopy"));cpbtn.title=T("actCopy");
  cpbtn.addEventListener("click",function(){
    var root=c.resultEl;if(!root)return;
    var txt=root.innerText||root.textContent||"";
    copyPlain(hideChunks(txt).replace(/\n{3,}/g,"\n\n").replace(/^\s+|\s+$/g,""));
  });
  cprow.appendChild(cpbtn);b.appendChild(cprow);
  var acts=document.createElement("div");acts.className="quiz-actions quiz-actions-out";
  var ab=document.createElement("button");ab.type="button";ab.className="quiz-btn ghost";ab.textContent=T("again");
  ab.addEventListener("click",function(){clearDraft();openQuiz(null);});
  acts.appendChild(ab);
  if(c._againEl&&c._againEl.parentNode)c._againEl.parentNode.removeChild(c._againEl);
  c._againEl=acts;
  if(c.resultEl&&c.resultEl.parentNode)c.resultEl.parentNode.insertBefore(acts,c.resultEl.nextSibling);
  else b.appendChild(acts);
}
function refreshResult(c){
  if(!c||!c.resultEl)return;
  var bb=c.resultEl.querySelector(".quiz-body");
  if(bb)fillResult(c,bb);
}
function cnToInt(s){
  if(/^\d+$/.test(s))return parseInt(s,10);
  var D={"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9};
  var sec=0,num=0,has=false;
  for(var i=0;i<s.length;i++){
    var ch=s.charAt(i);
    if(D[ch]){num=D[ch];has=true;}
    else if(ch==="十"){sec+=(num||1)*10;num=0;has=true;}
    else if(ch==="百"){sec+=(num||1)*100;num=0;has=true;}
    else if(ch==="千"){sec+=(num||1)*1000;num=0;has=true;}
    else if(ch==="零"||ch==="〇"){num=0;has=true;}
    else return NaN;
  }
  return has?sec+num:NaN;
}
function intToCn(n){
  var d=["零","一","二","三","四","五","六","七","八","九"];
  if(n<10)return d[n];
  if(n<20)return "十"+(n%10?d[n%10]:"");
  if(n<100)return d[Math.floor(n/10)]+"十"+(n%10?d[n%10]:"");
  if(n<1000){var rest=n%100;return d[Math.floor(n/100)]+"百"+(rest?(rest<10?"零":"")+intToCn(rest):"");}
  return String(n);
}
var ART_HEAD=/^第([一二三四五六七八九十百千零〇\d]+)条/;
var CHAP_HEAD=/^第[一二三四五六七八九十百千零〇\d]+章/;
function isTitleText(t){return t.length<=14&&!/[。；！？]/.test(t)&&!/[，、：]$/.test(t);}
function articleRange(text){
  var lines=String(text||"").split(/\r?\n/),clean=[],i,j,t,m,n,rest,complete,skipped,found=[];
  for(i=0;i<lines.length;i++){
    t=lines[i].replace(/^\s+|\s+$/g,"");
    if(!t)continue;
    if(/^[—–\-－]\s*\d{1,4}\s*[—–\-－]$/.test(t))continue;
    clean.push(t);
  }
  for(i=0;i<clean.length;i++){
    m=ART_HEAD.exec(clean[i]);
    if(!m)continue;
    n=cnToInt(m[1]);
    if(!isFinite(n))continue;
    rest=clean[i].slice(m[0].length).replace(/^\s+/,"");
    complete=false;
    if(rest&&!isTitleText(rest))complete=true;
    else{
      skipped=false;
      for(j=i+1;j<clean.length;j++){
        if(ART_HEAD.test(clean[j])||CHAP_HEAD.test(clean[j]))break;
        if(!skipped&&isTitleText(clean[j])){skipped=true;continue;}
        complete=true;break;
      }
    }
    if(complete)found.push(n);
  }
  if(!found.length)return "";
  var lo=Math.min.apply(null,found),hi=Math.max.apply(null,found);
  return lo===hi?("第"+intToCn(lo)+"条"):("第"+intToCn(lo)+"条-第"+intToCn(hi)+"条");
}
function docDisplay(doc){
  var d=String(doc||"");
  if(!d)return "";
  if(d.indexOf("支持人才高质量发展奖补")>=0)return "《人才奖补办法（2026-11号）》";
  if(d.indexOf("促进澳门青年创新创业")>=0)return "《澳青创业办法》";
  if(d.indexOf("微短剧产业发展扶持")>=0)return "《微短剧办法（2026-18号）》";
  var m=/《([^》]+)》/.exec(d);
  if(m)return "《"+m[1]+"》";
  return d;
}
function citeLabel(s){
  var name=docDisplay(s&&s.doc),range=articleRange(s&&s.quote);
  if(name&&range)return name+"· "+range;
  return name||range||"";
}
function hideChunks(t){
  var s=String(t==null?"":t);
  if(s.indexOf("chunk-")<0)return s;
  s=s.replace(/chunk-\d+（([^（）]*)）/g,"$1");
  s=s.replace(/[,，、；;]\s*chunk-\d+/g,"");
  s=s.replace(/\s+chunk-\d+/g,"");
  s=s.replace(/chunk-\d+/g,"");
  s=s.replace(/([㐀-鿿＀-￯])\s+(?=[㐀-鿿＀-￯])/g,"$1");
  s=s.replace(/（\s*，/g,"（").replace(/，\s*）/g,"）").replace(/\(\s*,/g,"(").replace(/,\s*\)/g,")");
  s=s.replace(/，\s*([。；！？])/g,"$1").replace(/,\s*([.;!?])/g,"$1").replace(/、\s*([。；！？）)])/g,"$1");
  s=s.replace(/（\s+/g,"（").replace(/\s+）/g,"）").replace(/\(\s+/g,"(").replace(/\s+\)/g,")");
  s=s.replace(/（\s*）/g,"").replace(/\(\s*\)/g,"");
  s=s.replace(/：\s*、/g,"：").replace(/、{2,}/g,"、").replace(/、\s+/g,"、").replace(/\s+、/g,"、");
  s=s.replace(/\s{2,}/g," ").replace(/^\s+|\s+$/g,"");
  var m=/^（([\s\S]*)）$/.exec(s);
  if(m&&m[1].indexOf("（")<0&&m[1].indexOf("）")<0&&m[1].indexOf("：")<0&&m[1].indexOf(":")<0)s=m[1];
  return s;
}
function scrubChunks(root){
  if(!root||(root.textContent||"").indexOf("chunk-")<0)return;
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),tn,nodes=[];
  while((tn=tw.nextNode()))nodes.push(tn);
  for(var i=0;i<nodes.length;i++){
    var v=nodes[i].nodeValue;
    if(v&&v.indexOf("chunk-")>=0){var nv=hideChunks(v);if(nv!==v)nodes[i].nodeValue=nv;}
  }
}
var QUOTE_LABELS=["引文：","Quote: ","引用：","Citação: ","인용: "];
function chatDocLabel(body){
  var m=/chunk-\d+(?:、chunk-\d+)*（([^（）]+)）/.exec(body.textContent||"");
  return m?docDisplay(m[1]):"";
}
function setTextTail(el,label){
  var nodes=el.childNodes;
  for(var i=nodes.length-1;i>=0;i--){
    var n=nodes[i];
    if(n.nodeType===3&&/chunk-\d+/.test(n.nodeValue||"")){
      n.nodeValue=n.nodeValue.replace(/（chunk-\d+(?:（[^）]*）)?）\s*$/,"").replace(/\s+$/,"")+(label?"（"+label+"）":"");
      return;
    }
  }
}
var SRC_LINE_RE=/^\s*(?:[（(]\s*(?:来源文件|來源文件)\s*[：:][^（）]*[）)]|(?:来源文件|來源文件)\s*[：:]\s*\S[^。！？；]*)\s*$/;
function stripSrcLines(body){
  if(!body)return;
  var txt=body.textContent||"";
  if(txt.indexOf("来源文件")<0&&txt.indexOf("來源文件")<0)return;
  var i,el;
  if(!body.children.length){
    var lines=txt.split(/\r?\n/),kept=[],removed=false,p=false,out=[];
    for(i=0;i<lines.length;i++){
      if(SRC_LINE_RE.test(lines[i])){removed=true;continue;}
      kept.push(lines[i]);
    }
    if(!removed)return;
    for(i=0;i<kept.length;i++){
      if(!kept[i].trim()){if(p)continue;p=true;}else p=false;
      out.push(kept[i]);
    }
    body.textContent=out.join("\n");
    return;
  }
  var list=[];
  for(i=0;i<body.children.length;i++)list.push(body.children[i]);
  for(i=0;i<list.length;i++){
    el=list[i];
    if(SRC_LINE_RE.test(el.textContent||"")){
      var nx=el.nextElementSibling;
      if(el.parentNode)el.parentNode.removeChild(el);
      if(nx&&nx.classList&&nx.classList.contains("msg-gap")&&nx.parentNode)nx.parentNode.removeChild(nx);
    }
  }
}
function cleanChatCites(body){
  if(!body||(body.textContent||"").indexOf("chunk-")<0)return;
  var docLabel=chatDocLabel(body);
  var kids=body.children,group=null,i,q,el,txt,lab;
  for(i=0;i<kids.length;i++){
    el=kids[i];txt=el.textContent||"";
    if(/chunk-\d+(?:、chunk-\d+)*（[^（）]+）/.test(txt)&&!el.querySelector("*")){
      el.textContent=txt.replace(/chunk-\d+(?:、chunk-\d+)*（([^（）]+)）/g,function(_,d){return docDisplay(d);});
      group=null;continue;
    }
    lab="";
    for(q=0;q<QUOTE_LABELS.length;q++){if(txt.indexOf(QUOTE_LABELS[q])===0){lab=QUOTE_LABELS[q];break;}}
    var bare=txt.replace(/（chunk-\d+(?:（[^）]*）)?）\s*$/,"");
    if(lab)group={lines:[bare.slice(lab.length)]};
    else if(group){
      if(el.classList&&el.classList.contains("msg-h")){group=null;continue;}
      group.lines.push(bare);
      if(group.lines.length>140)group=null;
    }
    if(group&&/（chunk-\d+(?:（[^）]*）)?）\s*$/.test(txt)){
      var range=articleRange(group.lines.join("\n"));
      var label=docLabel&&range?docLabel+"· "+range:(docLabel||range);
      setTextTail(el,label);
      group=null;
    }
  }
  var tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT),tn,nodes=[];
  while((tn=tw.nextNode()))nodes.push(tn);
  for(i=0;i<nodes.length;i++){
    var v=nodes[i].nodeValue;
    if(v&&v.indexOf("chunk-")>=0){var nv=hideChunks(v);if(nv!==v)nodes[i].nodeValue=nv;}
  }
}
function quoteBlocks(text){
  var lines=String(text||"").split(/\r?\n/),clean=[],i,t;
  for(i=0;i<lines.length;i++){
    t=lines[i].replace(/^\s+|\s+$/g,"");
    if(!t)continue;
    if(/^[—–\-－]\s*\d{1,4}\s*[—–\-－]$/.test(t))continue;
    clean.push(t);
  }
  var blocks=[],cur=null;
  function push(kind,head,body){var bl={kind:kind,head:head||"",body:body||""};blocks.push(bl);cur=bl;}
  function joiner(a,b){
    if(!a)return b;
    var x=a.charAt(a.length-1),y=b.charAt(0);
    return (/[A-Za-z0-9]/.test(x)&&/[A-Za-z0-9]/.test(y))?a+" "+b:a+b;
  }
  var ART=/^(第[一二三四五六七八九十百千零〇\d]+[条章])([\s\S]*)$/;
  var ITEM=/^([（(][一二三四五六七八九十\d]+[）)])([\s\S]*)$/;
  clean.forEach(function(line){
    var m=ART.exec(line);
    if(m){
      var rest=m[2].replace(/^\s+/,"");
      if(rest&&rest.length<=10&&!/[。；！？]/.test(rest))push("art",m[1]+" "+rest,"");
      else push("art",m[1],rest);
      return;
    }
    var im=ITEM.exec(line);
    if(im){push("item",im[1],im[2].replace(/^\s+/,""));return;}
    if(line.length<=8&&!/[。；：！？，、·]/.test(line)){push("head","",line);return;}
    if((!cur||cur.kind==="title")&&line.length<=26&&!/[。；！？]/.test(line)&&!/[，、：]$/.test(line)){push("title","",line);return;}
    if(!cur||cur.kind==="head"||cur.kind==="title"){push("para","",line);return;}
    cur.body=joiner(cur.body,line);
  });
  return blocks;
}
function numVal(s){
  s=String(s==null?"":s);
  if(/^\d+$/.test(s))return parseInt(s,10);
  return cnToInt(s);
}
function parseCiteAnn(ann){
  var out=[];
  if(!ann)return out;
  ann=String(ann).split(/[：:]/)[0].replace(/^\s+|\s+$/g,"").replace(/^申报指南/,"");
  var dm=/^定义([一二三四五六七八九十\d、，,]+)$/.exec(ann);
  if(dm){
    dm[1].split(/[、，,]/).forEach(function(p){var n=numVal(p);if(isFinite(n))out.push({def:n});});
    return out;
  }
  var re=/第([一二三四五六七八九十百千零〇\d]+)条([一二三四五六七八九十\d])?/g,m;
  while((m=re.exec(ann))){
    var a=numVal(m[1]);if(!isFinite(a))continue;
    var it=m[2]?numVal(m[2]):null;
    out.push({art:a,item:isFinite(it)?it:null});
  }
  return out;
}
function citesOf(str){
  var out=[],re=/chunk-\d+(?:（([^）]*)）)?/g,m,s=String(str||"");
  while((m=re.exec(s))){
    out.push({chunk:/chunk-\d+/.exec(m[0])[0],targets:parseCiteAnn(m[1]||"")});
  }
  return out;
}
function collectTargets(r){
  var map={};
  function add(str){
    citesOf(str).forEach(function(c){
      var arr=map[c.chunk]||(map[c.chunk]=[]);
      c.targets.forEach(function(t){
        var dup=false;
        for(var i=0;i<arr.length;i++){if(arr[i].art===t.art&&arr[i].item===t.item&&arr[i].def===t.def){dup=true;break;}}
        if(!dup)arr.push(t);
      });
    });
  }
  if(r){
    (r.sources||[]).forEach(function(s){if(s)add(s.cite);});
    (r.missing||[]).forEach(function(s){if(s)add(s.cite);});
    (r.benefits||[]).forEach(function(s){if(s)add(s.cite);});
  }
  if(card&&card.questions)card.questions.forEach(function(q){if(q)add(q.helpCite);});
  return map;
}
function quoteBlocksA(text){
  var lines=String(text||"").split(/\r?\n/),clean=[],i,t;
  for(i=0;i<lines.length;i++){
    t=lines[i].replace(/^\s+|\s+$/g,"");
    if(!t)continue;
    if(/^[—–\-－]\s*\d{1,4}\s*[—–\-－]$/.test(t))continue;
    clean.push(t);
  }
  var blocks=[],cur=null,curArt=null,curItem=null;
  function push(kind,head,body,meta){
    var bl={kind:kind,head:head||"",body:body||"",art:curArt,item:curItem,src:!!(meta&&meta.src),chap:!!(meta&&meta.chap)};
    blocks.push(bl);cur=bl;
  }
  function joiner(a,b){
    if(!a)return b;
    var x=a.charAt(a.length-1),y=b.charAt(0);
    return (/[A-Za-z0-9]/.test(x)&&/[A-Za-z0-9]/.test(y))?a+" "+b:a+b;
  }
  var ART=/^(第[一二三四五六七八九十百千零〇\d]+[条章])([\s\S]*)$/;
  var ITEM=/^([（(][一二三四五六七八九十\d]+[）)])([\s\S]*)$/;
  clean.forEach(function(line){
    var m=ART.exec(line);
    if(m){
      var isArt=/条$/.test(m[1]),rest=m[2].replace(/^\s+/,"");
      if(isArt){curArt=numVal(m[1].slice(1,-1));if(!isFinite(curArt))curArt=null;}
      else curArt=null;
      curItem=null;
      if(rest&&rest.length<=10&&!/[。；！？]/.test(rest))push("art",m[1]+" "+rest,"",{src:isArt,chap:!isArt});
      else push("art",m[1],rest,{src:isArt,chap:!isArt});
      blocks[blocks.length-1].item=null;
      return;
    }
    var im=ITEM.exec(line);
    if(im){
      var inm=numVal(im[1].replace(/[（）()]/g,""));
      curItem=isFinite(inm)?inm:null;
      push("item",im[1],im[2].replace(/^\s+/,""));
      return;
    }
    if(line.length<=8&&!/[。；：！？，、·]/.test(line)){push("head","",line);return;}
    if((!cur||cur.kind==="title")&&line.length<=26&&!/[。；！？]/.test(line)&&!/[，、：]$/.test(line)){push("title","",line);return;}
    if(!cur||cur.kind==="head"||cur.kind==="title"){push("para","",line);return;}
    cur.body=joiner(cur.body,line);
  });
  var firstArt=null;
  for(i=0;i<blocks.length;i++){if(blocks[i].src){firstArt=blocks[i].art;break;}}
  if(firstArt&&firstArt>1){
    for(i=0;i<blocks.length;i++){
      if(blocks[i].src)break;
      if(!blocks[i].chap&&blocks[i].kind!=="title"&&blocks[i].art==null)blocks[i].art=firstArt-1;
    }
  }
  return blocks;
}
function resolveTargets(blocks,targets){
  var defArt=null,i,j;
  for(i=0;i<blocks.length;i++){
    if(!blocks[i].src)continue;
    var title=blocks[i].head.replace(/^第[一二三四五六七八九十百千零〇\d]+条\s*/,"");
    if(!title){
      for(j=i+1;j<blocks.length;j++){
        if(blocks[j].src||blocks[j].chap)break;
        if(blocks[j].art===blocks[i].art&&blocks[j].kind==="head"){title=blocks[j].body;break;}
      }
    }
    if(title&&title.indexOf("定义")>=0){defArt=blocks[i].art;break;}
  }
  var list=[];
  (targets||[]).forEach(function(t){
    if(!t)return;
    if(t.def!=null){if(defArt!=null)list.push({art:defArt,item:t.def});}
    else if(t.art!=null)list.push({art:t.art,item:t.item==null?null:t.item});
  });
  return list;
}
function blockSelected(bl,list){
  if(bl.art==null)return false;
  for(var i=0;i<list.length;i++){
    var t=list[i];
    if(bl.art!==t.art)continue;
    if(bl.src)return true;
    if(t.item==null)return true;
    if(bl.item==null)return true;
    if(bl.item===t.item)return true;
  }
  return false;
}
function pickBlocks(blocks,list){
  var sel=[],i;
  for(i=0;i<blocks.length;i++)if(blockSelected(blocks[i],list))sel.push(blocks[i]);
  if(sel.length)return{blocks:sel,targeted:true};
  return{blocks:[],targeted:false};
}
function specFromList(list,blocks){
  var order=[],seen={},i;
  blocks.forEach(function(bl){if(bl.art!=null&&!seen[bl.art]){seen[bl.art]=1;order.push(bl.art);}});
  var byArt={};
  list.forEach(function(t){
    var g=byArt[t.art]||(byArt[t.art]={whole:false,items:[]});
    if(t.item==null)g.whole=true;
    else if(g.items.indexOf(t.item)<0)g.items.push(t.item);
  });
  var parts=[],run=[];
  function flush(){
    if(!run.length)return;
    if(run.length>=2)parts.push("第"+intToCn(run[0])+"条-"+"第"+intToCn(run[run.length-1])+"条");
    else parts.push("第"+intToCn(run[0])+"条");
    run=[];
  }
  order.forEach(function(a){
    var g=byArt[a];if(!g)return;
    if(g.whole){
      if(run.length&&a!==run[run.length-1]+1)flush();
      run.push(a);
    }else{
      flush();
      g.items.sort(function(x,y){return x-y;});
      parts.push("第"+intToCn(a)+"条"+g.items.map(function(n){return "（"+intToCn(n)+"）";}).join(""));
    }
  });
  flush();
  return parts.join("、");
}
function quoteLabelFor(s,targets){
  var blocks=quoteBlocksA(s.quote);
  var list=resolveTargets(blocks,targets);
  var picked=pickBlocks(blocks,list);
  if(picked.targeted){
    var spec=specFromList(list,blocks),nm=docDisplay(s.doc);
    if(nm&&spec)return nm+"· "+spec;
    if(nm||spec)return nm||spec;
  }
  return citeLabel(s);
}
function renderQuoteBlocks(wrap,blocks,hlBlocks,dimBlocks){
  blocks.forEach(function(bl){
    var hl=hlBlocks&&hlBlocks.indexOf(bl)>=0?" quiz-q-hl":"";
    if(dimBlocks&&dimBlocks.indexOf(bl)>=0)hl+=" quiz-q-dim";
    if(bl.kind==="art"||bl.kind==="head"||bl.kind==="title"){
      var h=document.createElement("p");h.className="quiz-q-head"+hl;h.textContent=hideChunks(bl.kind==="art"?bl.head:bl.body);
      wrap.appendChild(h);
      if(bl.kind==="art"&&bl.body){var bp=document.createElement("p");bp.className="quiz-q-p"+hl;bp.textContent=hideChunks(bl.body);wrap.appendChild(bp);}
    }else if(bl.kind==="item"){
      var ip=document.createElement("p");ip.className="quiz-q-item"+hl;
      var st=document.createElement("strong");st.textContent=hideChunks(bl.head);ip.appendChild(st);
      ip.appendChild(document.createTextNode(hideChunks(bl.body)));
      wrap.appendChild(ip);
    }else{
      var pp=document.createElement("p");pp.className="quiz-q-p"+hl;pp.textContent=hideChunks(bl.body);wrap.appendChild(pp);
    }
  });
}
function quoteHead(wrap,s,label){
  if(!s.cite)return;
  var ct=document.createElement("div");ct.className="quiz-quote-cite";ct.textContent=label;
  var cm=/chunk-\d+/.exec(s.cite);if(cm)ct.setAttribute("data-chunk",cm[0]);
  wrap.appendChild(ct);
}
function buildQuote(s,targets,label){
  var wrap=document.createElement("div");wrap.className="quiz-quote";
  quoteHead(wrap,s,label);
  var blocks=quoteBlocksA(s.quote);
  var list=resolveTargets(blocks,targets);
  var picked=pickBlocks(blocks,list);
  renderQuoteBlocks(wrap,picked.blocks,null);
  return wrap;
}
function quizToast(msg){
  var t=document.getElementById("assistant-toast");if(!t)return;
  t.textContent=msg;t.hidden=false;
  clearTimeout(quizToast._tm);quizToast._tm=setTimeout(function(){t.hidden=true;},2200);
}
function copyPlain(txt){
  var fail=function(){quizToast(T("copyFail"));};
  if(!txt){fail();return;}
  var done=function(){quizToast(T("copiedOk"));};
  var fallback=function(){
    var ta=document.createElement("textarea");ta.value=String(txt);ta.readOnly=true;ta.style.cssText="position:fixed;top:0;left:0;width:2em;height:2em;opacity:0";document.body.appendChild(ta);
    var ok=false;
    try{ta.focus();ta.select();ta.setSelectionRange(0,ta.value.length);ok=document.execCommand("copy");}catch(e){}
    ta.remove();if(ok)done();else fail();
  };
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(String(txt)).then(done,fallback);return;}
  fallback();
}
function closePolicyDetail(c){
  if(c&&c.detailEl){
    if(c.detailEl.parentNode)c.detailEl.parentNode.removeChild(c.detailEl);
    c.detailEl=null;
  }
}
function openPolicyDetail(c,s,targets,label){
  if(!c)return;
  closePolicyDetail(c);
  var el=document.createElement("div");
  el.className="msg quiz-card quiz-detail";
  var head=document.createElement("div");head.className="quiz-head";
  var tw=document.createElement("div");
  var tt=document.createElement("div");tt.className="quiz-title";tt.textContent=docDisplay(s.doc)||T("relT");
  var nt=document.createElement("div");nt.className="quiz-detail-note";nt.textContent=T("detailNote");
  tw.appendChild(tt);tw.appendChild(nt);
  var x=document.createElement("button");x.type="button";x.className="quiz-x";x.setAttribute("aria-label",T("close"));x.innerHTML="&times;";
  x.addEventListener("click",function(){closePolicyDetail(c);});
  head.appendChild(tw);head.appendChild(x);
  el.appendChild(head);
  var body=document.createElement("div");body.className="quiz-body";
  var wrap=document.createElement("div");wrap.className="quiz-quote";
  quoteHead(wrap,s,label);
  var blocks=quoteBlocksA(s.quote);
  var list=resolveTargets(blocks,targets);
  var picked=pickBlocks(blocks,list);
  renderQuoteBlocks(wrap,blocks,picked.blocks);
  body.appendChild(wrap);
  scrubChunks(body);
  el.appendChild(body);
  c.detailEl=el;
  var m=msgsEl();
  if(m){
    if(c.resultEl&&c.resultEl.parentNode===m&&c.resultEl.nextSibling)m.insertBefore(el,c.resultEl.nextSibling);
    else m.appendChild(el);
    try{el.scrollIntoView({block:"start",behavior:"smooth"});}catch(e){try{el.scrollIntoView();}catch(e2){}}
  }
}
function mkSec(t){
  var s=document.createElement("div");s.className="quiz-sec";
  if(t){var h=document.createElement("div");h.className="quiz-sec-t";h.textContent=t;s.appendChild(h);}
  return s;
}
function mkList(){var u=document.createElement("ul");u.className="quiz-list";return u;}
function applyStatic(){
  var gt=document.getElementById("quiz-guide-t");
  if(gt)gt.textContent=T("guideT");
  var gs=document.getElementById("quiz-guide-s");
  if(gs)gs.textContent=T("guideS");
  if(card&&card.el){
    var ti=card.el.querySelector(".quiz-title");
    if(ti)ti.textContent=T("title");
    var qx=card.el.querySelector(".quiz-x");
    if(qx)qx.setAttribute("aria-label",T("close"));
  }
  var fus=document.querySelectorAll(".quiz-fu-btn");
  for(var i=0;i<fus.length;i++)fus[i].textContent=T("entry");
}
function wireEntries(){
  var guide=document.getElementById("quiz-guide-card");
  if(guide)guide.addEventListener("click",function(){openQuiz(null);});
}
var INVITE=/想测自己够不够格|帮我测一下|测测你够不够格|够不够格|check my eligibility|am i eligible|eligibility check|資格をチェック|資格があるかどうか|verificar (a )?elegibilidade|자격 확인|자격이 되는지/i;
function addReplyChip(n,pid){
  var row=document.createElement("div");row.className="msg-followups quiz-fu";
  var btn=document.createElement("button");btn.type="button";btn.className="fu-row";
  var ar=document.createElement("span");ar.className="fu-arrow";ar.setAttribute("aria-hidden","true");
  ar.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 3.5v5.7a3.8 3.8 0 0 0 3.8 3.8h10.2"/><path d="m14.9 9.4 3.6 3.6-3.6 3.6"/></svg>';
  var tx=document.createElement("span");tx.className="fu-text quiz-fu-btn";tx.textContent=T("entry");
  btn.appendChild(ar);btn.appendChild(tx);
  btn.addEventListener("click",function(){openQuiz(pid);});
  row.appendChild(btn);
  var tm=n.querySelector(".msg-time");
  tm?n.insertBefore(row,tm):n.appendChild(row);
}
function scanReplies(){
  var m=msgsEl();if(!m)return;
  var nodes=m.querySelectorAll(".msg:not(.user):not(.quiz-card)");
  for(var i=0;i<nodes.length;i++){
    var n=nodes[i];
    var body=n.querySelector(".msg-body");
    if(body){stripSrcLines(body);cleanChatCites(body);}
    if(n.querySelector(".quiz-fu"))continue;
    if(!body||!body.classList.contains("rich"))continue;
    var txt=body.textContent||"";
    if(!INVITE.test(txt))continue;
    addReplyChip(n,matchPolicy(txt));
  }
}
function openSubReport(sid){
  var m=msgsEl();if(!m)return;
  var w=document.getElementById("assistant-welcome");if(w)w.hidden=true;
  var el=document.createElement("div");
  el.className="msg quiz-card quiz-result";
  el.innerHTML='<div class="quiz-body"></div>';
  var b=el.querySelector(".quiz-body");
  var t=document.createElement("div");t.className="quiz-sec-t";t.textContent=T("reportT");b.appendChild(t);
  var rsel=document.createElement("select");rsel.className="quiz-input";
  [["已申报","repSubmitted"],["批了","repApproved"],["被拒","repRejected"],["已放弃","repAbandoned"]].forEach(function(pair){
    var op=document.createElement("option");op.value=pair[0];op.textContent=T(pair[1]);rsel.appendChild(op);
  });
  b.appendChild(rsel);
  var rin=document.createElement("input");rin.className="quiz-input";rin.type="text";rin.placeholder=T("repReasonPh");b.appendChild(rin);
  var rbtn=document.createElement("button");rbtn.type="button";rbtn.className="quiz-btn";rbtn.textContent=T("repBtn");b.appendChild(rbtn);
  var rerr=document.createElement("div");rerr.className="quiz-err";rerr.hidden=true;b.appendChild(rerr);
  rbtn.addEventListener("click",function(){
    rbtn.disabled=true;
    var rbody={id:sid,status:rsel.value};
    var rv=rin.value.trim();
    if(rv)rbody.reason=rv;
    fetch(API+"/api/sub-report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rbody)})
      .then(function(r){return r.json().then(function(d){if(!r.ok)throw (d&&d.error)||null;return d;});})
      .then(function(){rerr.textContent=T("repOk");rerr.hidden=false;rbtn.disabled=false;})
      .catch(function(e){rerr.textContent=(typeof e==="string"&&e)?e:T("repFail");rerr.hidden=false;rbtn.disabled=false;});
  });
  m.appendChild(el);
  if(el.scrollIntoView){try{el.scrollIntoView({block:"start",behavior:"smooth"});}catch(e){}}
}
function initSubReportLink(){
  var mt=/[?&]sub_report=([^&#]+)/.exec(window.location.search||"");
  if(!mt)return;
  var sid=mt[1];
  try{sid=decodeURIComponent(sid);}catch(e){}
  if(!sid)return;
  var tries=0;
  var iv=setInterval(function(){
    tries++;
    var panel=document.getElementById("assistant-panel");
    var fab=document.getElementById("assistant-fab");
    if(panel&&!panel.hidden){clearInterval(iv);openSubReport(sid);return;}
    if(fab&&tries%3===1)fab.click();
    if(tries>40)clearInterval(iv);
  },300);
}
function init(){
  applyStatic();wireEntries();initSubReportLink();
  var cm=msgsEl();
  if(cm)cm.addEventListener("contextmenu",function(e){
    var t=e.target;
    if(!t||!t.closest||!window.__ctxMenu)return;
    if(t.closest("input,textarea,select"))return;
    var node=t.closest(".msg");
    if(!node||node.classList.contains("user")||node.classList.contains("quiz-card")||node.classList.contains("pending"))return;
    var body=node.querySelector(".msg-body")||(node.classList.contains("results")?node:null);
    if(!body)return;
    e.preventDefault();
    var txt=hideChunks(body.innerText||body.textContent||"").replace(/^\s+|\s+$/g,"");
    if(!txt)return;
    window.__ctxMenu([
      {label:T("actCopy"),run:function(){copyPlain(txt);}},
      {label:T("ctxDel"),run:function(){if(node.parentNode)node.parentNode.removeChild(node);}}
    ],e.clientX,e.clientY);
  });
  var m=msgsEl();
  if(m&&window.MutationObserver){
    var pend=false;
    var obs=new MutationObserver(function(){
      if(pend)return;pend=true;
      setTimeout(function(){pend=false;scanReplies();},60);
    });
    obs.observe(m,{childList:true,subtree:true});
  }
  if(window.MutationObserver){
    new MutationObserver(function(){
      applyStatic();
      if(card){
        if(card.state==="form"&&card.policy)selectPolicy(card.policy);
        else if(card.state==="result")refetchResult();
        else if(card.state==="pick")renderPick();
      }
    }).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
