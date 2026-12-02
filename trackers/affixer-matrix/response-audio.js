// App-ready response clips and optional local imports. Original source identities remain for matching.
(function () {
    "use strict";
    const records = [
    {
        "id": "f654bbbf634f84902a3f5e2e45b971c361e084882823696ea068d6f3f116e97c",
        "label": "Annoyed 1"
    },
    {
        "id": "75bf5b70ab980bd0aae4421f99b450a7864894abaf5eb62f8c786acbf01a0715",
        "label": "Comfortable 1"
    },
    {
        "id": "ee35822f25feaf2fad0ffe286a75b344e63907c70a582a8004dfed5a0de7f918",
        "label": "Comfortable 2"
    },
    {
        "id": "bb79b3bdfb38dcc0504c46eca02444fe99fce6133afd13e650e29358679c0129",
        "label": "Disgusting 2"
    },
    {
        "id": "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29",
        "label": "Euphoric 1"
    },
    {
        "id": "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18",
        "label": "Forboding 4"
    },
    {
        "id": "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270",
        "label": "Hungry 1"
    },
    {
        "id": "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7",
        "label": "Hungry 2"
    },
    {
        "id": "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92",
        "label": "Laughter 2"
    },
    {
        "id": "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272",
        "label": "Laughter 3"
    },
    {
        "id": "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd",
        "label": "Laughter 8"
    },
    {
        "id": "2cbaa993dfc5d92d53bbc019a141ced50fcf269e12b25c63cf5c2b968182f5ce",
        "label": "Are You Afraid My Dear"
    },
    {
        "id": "82bb0e9db04c1f02c9c8ef7f5650429f0512b353b8d5c06caeaabc34da64c354",
        "label": "Are You Serious"
    },
    {
        "id": "69132a7f01365ff51f8d224ada738147cce993b7ca329c50d7f5df977b652f78",
        "label": "Beware"
    },
    {
        "id": "84aba9bed387a72c96150035f7215c05e56ce97de585e1cd8bfd65a627f74eb4",
        "label": "Do You Want To Play"
    },
    {
        "id": "cf5b8c9ce4a255ad25979ea177460be1956e79f9c3fdd4b0b8bb7d24b19e9e3a",
        "label": "Dont Look At Me That Way"
    },
    {
        "id": "91b4a6232856691c62f9bc72af4424f10d4a63e0ace1ddc21df00285526ad8f0",
        "label": "Dont Stare At Me"
    },
    {
        "id": "b74a163bd88cecf3b6c5bc8ef47b907ff9f5a994001fc7961dbb0f8e1f6dace8",
        "label": "Dont Talk Here"
    },
    {
        "id": "a6a009d033552fd81869bc7c368160cda006f3f10db8516479e8e144e78b7334",
        "label": "Get Me Out"
    },
    {
        "id": "1af8bea228f65433b84e9e2c4f1c8d4bd8d98ab390dc95b6c13f61d8e91a7fff",
        "label": "Die"
    },
    {
        "id": "b19f3a7b163eda3b06b6cf74ea95bc34951bc8ab914c71645bcafe585bf99fc9",
        "label": "Go Away Run Away"
    },
    {
        "id": "7be73049ddb9f8f76d9c3a20e8f25ade33ad06bf0b1e5ba9551db69b0238b5f1",
        "label": "I Cant Hear You"
    },
    {
        "id": "1325a89973b9b39e8f0dec4f6cf921a9ed127858ba91d50a32d69553ffbaa4da",
        "label": "If I Were You I Wouldnt Feel Secure"
    },
    {
        "id": "8c3aa74e100d2397bedbdd876a2d716c51959bde3957d1e79f8805de8693953d",
        "label": "Im Done With It"
    },
    {
        "id": "2e57da15d05309e7d3d65bdfeb12b1e945d65185455127297579934603899148",
        "label": "Let Me Tell You Something I Think I Dont Like You"
    },
    {
        "id": "62604195d9165415c4def9310d482a4d7999e3e0ca059512331e3e7eb97786ea",
        "label": "Lets Have Some Fun"
    },
    {
        "id": "b6bb497d4b87fcb9f7f429858ac72517409e89754daf5b69058aa27537326d6f",
        "label": "Maybe You Want To Take Those Pills I Dont Want To"
    },
    {
        "id": "64e41f2b7e4c75d1c1167df7446f22a670a11236ebb19cfabc25208b62267dad",
        "label": "No 3"
    },
    {
        "id": "cdd18a01446af3c49715fed5766edeeb8ab435e9d27dfefc9ca092dec8a549f6",
        "label": "No Dont Come To Close"
    },
    {
        "id": "b8a01b0733e4949095eb55e24a0093e21683df0c3855d092cd20bb6176b50bf7",
        "label": "Run"
    },
    {
        "id": "5909feae6865d0ff9d3bc5a2ba82504bf9c77321966775b093a6d6e7f57fcc3b",
        "label": "So Many Voices In My Head"
    },
    {
        "id": "ff42717d2eea31ba138a8b7e89eef9e089c4343369ddc1baae9e4f8b3e8c4f94",
        "label": "What Do You Think About Dying"
    },
    {
        "id": "6a90bcdf607cb4c250585ed14791070a53f2cc6c39eeb71b1e964b6197fdef55",
        "label": "Whats Wrong With My Brain"
    },
    {
        "id": "c96b0fda1e3fc2754c0d261dec7acdbee2c16cfc3b7ca530fce94bade3935e53",
        "label": "You Are Not Safe"
    },
    {
        "id": "29feb08f45663a47d195ee0272f267797d5faeb0da1cfd98332bc5cd08f6993e",
        "label": "You Look So Sad"
    },
    {
        "id": "0273c3b94a766b6a815e37a15f0b7b27ca6823935d67710977281c98991e8e7a",
        "label": "Die 01"
    },
    {
        "id": "f09c3934907207091588d0d02fd09707e7e16fb31feca08defb4147d763478e4",
        "label": "Die 02"
    },
    {
        "id": "09478e9bf3c1d18b27edda949b6735360fc683c3e7ce2577a71a476b7c3174f4",
        "label": "Grunt 01"
    },
    {
        "id": "35aa1dbb29d5c3bfee80a77a9363823c83c751a1a4def3e65a73c8d5353bd405",
        "label": "Grunt 02"
    },
    {
        "id": "f9e762bf16e2530a6cfbc5eab7c0c640863cd815068533598630e00242e695c1",
        "label": "Grunt 03"
    },
    {
        "id": "5bb58293b4f5938615a6124ed500e554e2e0bf9503c2f93ce97ff80717d5254a",
        "label": "Hello 01"
    },
    {
        "id": "49975b031a4d9271d1dcd7ef0d6bcb282c1903d3a8c8034f0299e54bf40b4057",
        "label": "Hello 02"
    },
    {
        "id": "fd81edbd2f026776e39fae19d2c53ecb914eb5c19d0cef8287b3c88b62a4325b",
        "label": "Hello 03"
    },
    {
        "id": "8e3fb7f0510fb35ddd09c8f01b5fb51324f12c442c52795117e96079e5dfbab6",
        "label": "IAm Here 01"
    },
    {
        "id": "79c921d16c1c32623a1abfdaff3b998cc90e6e0161352889774011d43f1b1283",
        "label": "IAm Here 02"
    },
    {
        "id": "1fdbec5d55c19f8013f27d507ba8c2bf355717ecc0c0fdaaaf2229e7cc8a1c72",
        "label": "IAm Here 03"
    },
    {
        "id": "32b158da93db5cbf2b9f3e980f1fc6d245a6fb1fa876366178c0644c085f95dd",
        "label": "IAm Here 04"
    },
    {
        "id": "ce197bd8d68222d95441704348b07b95e6b52de99e4faff5ead7c8ab43fa07b8",
        "label": "IAm Here 05"
    },
    {
        "id": "9ec77b41e61c6f12f958d626619e1354e4b02086d79a0eee2fbb784bbf9d4ac6",
        "label": "IAm Here 06"
    },
    {
        "id": "30319135ea146e851189c64c9e937cb4990db551cba18a480b44d7ab93bd6fc6",
        "label": "IAm Here 07"
    },
    {
        "id": "37eb9b50639d2914c1f38394b959d945fe916d9c275165dba069d85f8515d201",
        "label": "IWill Find You 01"
    },
    {
        "id": "8bf5d705a350a49e4c37696411c2cb0fce1da97e240f3af82090caf38d4c7c3e",
        "label": "IWill Find You 02"
    },
    {
        "id": "0ed4132b5a30e30718f6176c4b1f3c140f5453dc89e5ca2b220a07896d596dac",
        "label": "IWill Find You 03"
    },
    {
        "id": "2639a14487497c6dddc6791edd891bf1acbc5c51ebae8659503ee0bc3fa5385e",
        "label": "IWill Find You 04"
    },
    {
        "id": "8b740a0ddc3fe1b5c645a642bb38609af256dbcaf08520abe3a72c023a684daa",
        "label": "IWill Find You 05"
    },
    {
        "id": "9eab9c505afac35cc39f5b6511019b23eda74a3df513ea67c3cc6d932e5fc630",
        "label": "IWill Find You 06"
    },
    {
        "id": "15be8108a5b4e463dbd82dc420cee6a528e0b5d7aa04dcd651d32d96274e05de",
        "label": "Im Going To Get You 01"
    },
    {
        "id": "33ed31f05128f053c561b424d67339e1652d332047ff0c8d6436cc744f760f87",
        "label": "Im Going To Get You 02"
    },
    {
        "id": "ab2b3ec5bd24ccb77ea9d8df95f1c1d5e417613afd6056a1a293a82b9d761450",
        "label": "Im Going To Get You 03"
    },
    {
        "id": "53194848e5cd2bd326c85a9dc0fd4e8fce17869c56201a3c86855754e11ee90a",
        "label": "Kill 01"
    },
    {
        "id": "3cab375b7a2e06b5709905018f66d1468afba14d2361b68832cfdcc18c059cc7",
        "label": "Laughing 01"
    },
    {
        "id": "e30294c3f23b3cfe9978633d7678aa8a25783509a1ea48b7775e87b3e4088d87",
        "label": "Laughing 02"
    },
    {
        "id": "d7c008e350099a8c7f557552005a088d3ef78555da1cf5ca110153fed89f2e6b",
        "label": "No 01"
    },
    {
        "id": "0ac19beb59fc98cd2fc1c2a1365f51225a75c53c61a3a0369a43ed8a89636081",
        "label": "No 02"
    },
    {
        "id": "e2cbbc662df9b91bafb2c472656e6cf7b849d741bbd78b0d0877e4d6c290f7e5",
        "label": "Run 01"
    },
    {
        "id": "5435c043162d6ad86a286292d343fa9bad4275eeb70a5d22e243be88647646a2",
        "label": "Run 02"
    },
    {
        "id": "e2e995f7c2670d386f0bb8c66b84aa59e5b4b2b82ba6e9b309c03f224d9dc7ff",
        "label": "Run 03"
    },
    {
        "id": "59a8abcc5bcc7e5199dc53feb8687004dea6569ecde8b7633ab9d474db039296",
        "label": "Youre Going To Die Here 01"
    },
    {
        "id": "6d418c1ccb384c2eb8b54d5b52b5e1e7d39cf7f62c753152c6f0436afe305dd2",
        "label": "Youre Going To Die Here 02"
    },
    {
        "id": "1584f0f954d4262bb816cbabb97ed37f952f60318124f5bb086c6f00bcfa7486",
        "label": "Youre Going To Die Here 03"
    },
    {
        "id": "455e8147abfbd50808e3c75d07b14ff5aa7d15877ac35b400149aedf0468a69c",
        "label": "Youre Going To Die Here 04"
    },
    {
        "id": "7660a5ae515857d656d75ba6f014bee6a086b752d36b311658ec239add43c134",
        "label": "Youre Never Gonna Leave Here 01"
    },
    {
        "id": "298d20bd3aa9a0ef3312037c2d9d730da24c02610005f0b421ce71f7ac00c02c",
        "label": "Youre Never Gonna Leave Here 02"
    },
    {
        "id": "42f678317796b7811c67ddd88dc2c6a503d83ed5e84ac1c15f93ca43decd62c6",
        "label": "Youre Never Gonna Leave Here 03"
    },
    {
        "id": "b006a54eab41f25c214fb7049457f55bf3b7cbc5fc49521d2496b8007535c755",
        "label": "Youre Never Gonna Leave Here 04"
    },
    {
        "id": "a2ae7b86748565442a93b9b5e3c7994a6b3cd1a608ead826252b7d9733bcdc0f",
        "label": "I Was Murdered"
    },
    {
        "id": "f785165bff6fa574db3f32e4aa5b3cdb20004b67b1f5dabd9a1bcd0a1d7ec3a5",
        "label": "Can You Hear Me"
    },
    {
        "id": "28d35708ba829e204eae182abad42520f04bbefe4c9c8bc3c9d4c55010946909",
        "label": "Hide"
    },
    {
        "id": "578b9da2a210e9c10151f38df495167c6978cf57c142b741ca845b2778512b80",
        "label": "I Hear You"
    },
    {
        "id": "6e2d7fcec9e92e214242451c7ae09bdaa7c08e5ca6dd042eccf6f9c42fb62b49",
        "label": "It Was Her"
    },
    {
        "id": "8bed79a7f3dabdd73ba4bf3fa8dab8fce8913a530ddacc6019d213ac91db9a1b",
        "label": "Murdered"
    },
    {
        "id": "e0cea45e1505a6701f35e75e45bca3725c3eef231eaf240e636a7481cf6440bb",
        "label": "No"
    },
    {
        "id": "0bc0e35870371b5010204e4e18cfff49187c089f12de39d4876a5370995da21f",
        "label": "Run"
    },
    {
        "id": "d6544d9a7a1e3d3172a769639bb6eb845557019ecf5f430457be1afd7e704cec",
        "label": "Stay Away from There"
    },
    {
        "id": "741b8ef57f73f6684cfa21be0148957fe96d6784ce335651309e876f06665fac",
        "label": "Victoria"
    },
    {
        "id": "37994a29775f232b4da12ced5a1c6a2c48420939b48cbbde0337716f0b0fca30",
        "label": "Wasnt An Accident"
    },
    {
        "id": "294c367588e8ddb88fe25f61d950706ff50be137e6e60fcb7d8938e09a6d1a07",
        "label": "Where You Cant See"
    },
    {
        "id": "95f96daf7f38481fbe6911130fe981d48368badecf041342f12964fbcfa22842",
        "label": "Yes"
    },
    {
        "id": "4c704a1f769466d946afaff385059bb6d0372f7ca8d1643d19fa46f016c2e60e",
        "label": "You Shouldnt Have"
    },
    {
        "id": "43cf53cdbb87658f3ed4d5f2bcce1a8dc7adb4cb3024e2e9b30d99e800dbda88",
        "label": "Youre Next"
    },
    {
        "id": "6c10d2ba0e828e641ba088333cd00872ed55527f173261030ab459e2e17960e6",
        "label": "Excuse Me"
    },
    {
        "id": "0df4c4de753e7d909d26bb5135a2ffdc3fbed2fc9ba829df4b08ee48c2694e23",
        "label": "Prays Wont Help"
    },
    {
        "id": "65bf1d88bf7b251c4573995a31e2d92fabc053568ed74fd766314451d115db8a",
        "label": "Suffering Sustains Me"
    },
    {
        "id": "2f4b7c897dd741055e1742b6cfdc14a50459f8424c3f0debcef3f3ad8f212ab8",
        "label": "Allow Me To End You"
    },
    {
        "id": "7a655a5330cab9ea6f495a1b77d2698bc0d2c20aa1dafba5e0c1c2bdf9a32c01",
        "label": "Almost"
    },
    {
        "id": "b4bd9fb3f8e2d71b69015c075f7354fd628dc15afe39116370931ea48aff0ef8",
        "label": "Already Dead"
    },
    {
        "id": "d2a5b45893657fbb2062b33dad1e7249b68edc3e57277bdce74b15b7227c4fd5",
        "label": "Alright"
    },
    {
        "id": "19e72c00884b7cbcbaf1e59d210931663c9d43e6747b18d85cf32ae1e24f9b90",
        "label": "Amusing Gesture"
    },
    {
        "id": "8d49fa412d576c13ba36ecfb3ad6bea8a40e910c29eb8502933b8e74449c46c2",
        "label": "Awaken Me"
    },
    {
        "id": "81d9d12936453e900e5de26ee28fe3a1f2d730e12fc32397bd6689a1d70bbcef",
        "label": "Cant Kill What Is Dead"
    },
    {
        "id": "e722ee83296a0aff850a1c7bd1ad39d08820a196007c695ecb5c652c6ac0fd82",
        "label": "Death"
    },
    {
        "id": "9e350e3d14c98b1fa21caf0ce93210640c5d36253dbace34f47cd5edb9341ad5",
        "label": "Death 2"
    },
    {
        "id": "66858bf19ffb75a02bf826acfd510804c1efb026a7d3292ea1c29784209f761b",
        "label": "Death Is All Youll Fine"
    },
    {
        "id": "c7c937d3bba7227be6b1ffec5f95db8819b6f1e33e1284f84abfdf17eff6daf8",
        "label": "Deliver To Death"
    },
    {
        "id": "eeb97b3d359199c233d8763cda09940c500e86875558e4151f8ebd112f6178be",
        "label": "Doom"
    },
    {
        "id": "b503b88dff663d5a7fa2781157c37da2e5a364c89cf0fe8209579953e6378dad",
        "label": "Grunt"
    },
    {
        "id": "8095965386be1d8ee9e027d022fea685bb341b2920ee54228a5de33ca79ed64f",
        "label": "Here"
    },
    {
        "id": "8296cff2314dc96a73657f913020932818f9faa35d74d2c6f3e0ec47b3f4bba6",
        "label": "It Has Come To This"
    },
    {
        "id": "b2309bc57021b08a3e57bddcd1939f0f73e105eea131634931640332482425ee",
        "label": "Laugh 2"
    },
    {
        "id": "5ac0843167a915f05479cba7ef58f8bd6c87792e7ff150f5802ba9edd404cca1",
        "label": "Laughing"
    },
    {
        "id": "31f313983d32431473499ab47f5c4e195efc8725b6ce7aa990b5a27445782e0e",
        "label": "Lifeless Corpse"
    },
    {
        "id": "a61dd1dc324cb864406188939eda3441079ee6c8cf6b942a7e1e52bca7f03477",
        "label": "No"
    },
    {
        "id": "7ea1156dc54baa71b9d89b7b507cb7de8bafd1dee2507ac619849f013ecf926d",
        "label": "No 2"
    },
    {
        "id": "bc10e2f03d382d02c5d6ceaed13cd0c7966ec2bd074280f6551332be71b02414",
        "label": "Nothing Save you"
    },
    {
        "id": "0a1d5349685c1a2819c36991a7a903148c37ab833b6546012ec14c4d9116bae4",
        "label": "Play Thing"
    },
    {
        "id": "691461a0174ce5664e9c501aab3567c74e2586cfff4d81552d48304d525739ff",
        "label": "Say No More"
    },
    {
        "id": "ed2d6e344bfc0ff4d9e008428224eae89e293d3dc2d615149dd816df0ab65022",
        "label": "Stop"
    },
    {
        "id": "24e7a72a5cdb5eccb1d496603ee5100bc4d0121473ac0fb064a1079512f101d8",
        "label": "Strength"
    },
    {
        "id": "cdfaed3a052f19e2ce08dcae5960e546aa065664b3b7771b7ea3be9cdaaf43ec",
        "label": "Take Him"
    },
    {
        "id": "dc1633d7c6e11cc59097b3e07e4337fd2f8e7f84efdc6fdea478f9b807c8667a",
        "label": "This Ends Now"
    },
    {
        "id": "481c5691ce960cb040832160eccf08ca61a7fbaf8862deb8e5055cbdefaeb432",
        "label": "Welcome"
    },
    {
        "id": "537caf2051e0f1a458063c9e30c5a1df042532446f26ce82dcd13fdd696d3c59",
        "label": "Where"
    },
    {
        "id": "1fc8b4304a990f2b860d6ba86464bda83dbb2f4effad278aba8750460647cee3",
        "label": "Yes"
    },
    {
        "id": "af20e72c7ac200464f487c1550e5d751485e227abbbb4a9964eb37b29b72b699",
        "label": "Hunting"
    },
    {
        "id": "adeacf6ef3a2f428b8216a6d1392b48d8b99d9546cfd1b44b2154fca7b6770d6",
        "label": "Hurt You"
    },
    {
        "id": "4bfaf4b2af8dbcec5d839d0255cafe36560ddda4e39c6d7764d358f11cf32843",
        "label": "IDont Want To Hurt You"
    },
    {
        "id": "8e553991f584487bea1bdad8b6e4b0a9941d5ea97f022f9969ea332e71f6a5e8",
        "label": "Im Sorry"
    },
    {
        "id": "f99e84e0b71243fde9a2ff61fde0e04fa768dd2b32eb04bc77f44d8d6235e9b8",
        "label": "Not Friendly"
    },
    {
        "id": "5770b8cf97b9e574a50d5049f755e738046bb54bfd9bd582dfcc7d992278b30f",
        "label": "Over Soon"
    },
    {
        "id": "efae307c5cd2c5e565128ab123f2c0d5023c84d191c778f112c99d10cc4bcb1d",
        "label": "Quiet"
    },
    {
        "id": "efb8250b012424d48d101948d24294b504a6327a762166edf473dafa3799a4ed",
        "label": "IDont Want To Hurt You 01"
    },
    {
        "id": "229d9f10c9223e6545621f12a087c6eea630bf3fd4b6e61a0f6426fe5e9cac15",
        "label": "IDont Want To Hurt You 02"
    },
    {
        "id": "722d9b3fbb63141a89ea937b520781140552120bd7e28b423225b5b9ec1b2c46",
        "label": "Im Sorry 01"
    },
    {
        "id": "5d497fb7ed762183ce8b6ac721a518f315c7c55d2336ee6053721eaf0ef8d55f",
        "label": "Im Sorry 02"
    },
    {
        "id": "463f847644d0187bc94af68dad20d33be8f1f5052706442a908045c25522c304",
        "label": "You Should Leave Now 01"
    },
    {
        "id": "07cf837764978d4678b8b5c6634fbb68d85f48e941dcfe2e393957605a485477",
        "label": "You Should Leave Now 02"
    },
    {
        "id": "2f9f48c86cd7544f41a736272e112cc7ca647a26221043ff5129fdb017fe45e8",
        "label": "You Should Leave Now 03"
    },
    {
        "id": "1967d48d1bf7b5d76f203c7ff9b9742d087ff8ee220485f890c8da516fe5d1ae",
        "label": "Please Help"
    },
    {
        "id": "4273e143ca24393996da31ebb187fef9dcc5a8288bd086c0ca18f57ab7d80682",
        "label": "Shouldnt Be Here"
    },
    {
        "id": "d9974f635aa43972abae375ea95317ce406ba4e32096247f78439ce701b2e6de",
        "label": "You Dont belong"
    },
    {
        "id": "7a41ab5e7b46172732472a028dfd8e89943861fa682d7ba90c1d54f95b9ea0cf",
        "label": "Youll Die If"
    },
    {
        "id": "276b51a201fcbedd344a233b4b684fe3d6f9312762d7762c14466d5e148a9c63",
        "label": "Shouldnt Be Here"
    },
    {
        "id": "1c54451c9e0c5864b4c9c791fcac04e60dd57e3514ecb812f10f8268fbcf291c",
        "label": "Warning You"
    },
    {
        "id": "e8bbe9b78134a37a62c1d7214c381b817c6debb2955c0992ccffa08962002902",
        "label": "You Shouldnt Do That"
    },
    {
        "id": "79e376fb34a8e431e05b4c1d756ad23064660d440946482736b5369f047400f5",
        "label": "Banshee scream 01"
    },
    {
        "id": "d208fbff960a89a1c0787a9d12968b09de7533209c01d90ff049439a7df66472",
        "label": "Banshee scream 02"
    }
];
    const groups = [
    {
        "label": "Standard responses",
        "ids": [
            "f654bbbf634f84902a3f5e2e45b971c361e084882823696ea068d6f3f116e97c",
            "75bf5b70ab980bd0aae4421f99b450a7864894abaf5eb62f8c786acbf01a0715",
            "ee35822f25feaf2fad0ffe286a75b344e63907c70a582a8004dfed5a0de7f918",
            "bb79b3bdfb38dcc0504c46eca02444fe99fce6133afd13e650e29358679c0129",
            "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29",
            "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18",
            "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270",
            "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7",
            "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92",
            "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272",
            "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd",
            "2cbaa993dfc5d92d53bbc019a141ced50fcf269e12b25c63cf5c2b968182f5ce",
            "82bb0e9db04c1f02c9c8ef7f5650429f0512b353b8d5c06caeaabc34da64c354",
            "69132a7f01365ff51f8d224ada738147cce993b7ca329c50d7f5df977b652f78",
            "84aba9bed387a72c96150035f7215c05e56ce97de585e1cd8bfd65a627f74eb4",
            "cf5b8c9ce4a255ad25979ea177460be1956e79f9c3fdd4b0b8bb7d24b19e9e3a",
            "91b4a6232856691c62f9bc72af4424f10d4a63e0ace1ddc21df00285526ad8f0",
            "b74a163bd88cecf3b6c5bc8ef47b907ff9f5a994001fc7961dbb0f8e1f6dace8",
            "a6a009d033552fd81869bc7c368160cda006f3f10db8516479e8e144e78b7334",
            "1af8bea228f65433b84e9e2c4f1c8d4bd8d98ab390dc95b6c13f61d8e91a7fff",
            "b19f3a7b163eda3b06b6cf74ea95bc34951bc8ab914c71645bcafe585bf99fc9",
            "7be73049ddb9f8f76d9c3a20e8f25ade33ad06bf0b1e5ba9551db69b0238b5f1",
            "1325a89973b9b39e8f0dec4f6cf921a9ed127858ba91d50a32d69553ffbaa4da",
            "8c3aa74e100d2397bedbdd876a2d716c51959bde3957d1e79f8805de8693953d",
            "2e57da15d05309e7d3d65bdfeb12b1e945d65185455127297579934603899148",
            "62604195d9165415c4def9310d482a4d7999e3e0ca059512331e3e7eb97786ea",
            "b6bb497d4b87fcb9f7f429858ac72517409e89754daf5b69058aa27537326d6f",
            "64e41f2b7e4c75d1c1167df7446f22a670a11236ebb19cfabc25208b62267dad",
            "cdd18a01446af3c49715fed5766edeeb8ab435e9d27dfefc9ca092dec8a549f6",
            "b8a01b0733e4949095eb55e24a0093e21683df0c3855d092cd20bb6176b50bf7",
            "5909feae6865d0ff9d3bc5a2ba82504bf9c77321966775b093a6d6e7f57fcc3b",
            "ff42717d2eea31ba138a8b7e89eef9e089c4343369ddc1baae9e4f8b3e8c4f94",
            "6a90bcdf607cb4c250585ed14791070a53f2cc6c39eeb71b1e964b6197fdef55",
            "c96b0fda1e3fc2754c0d261dec7acdbee2c16cfc3b7ca530fce94bade3935e53",
            "29feb08f45663a47d195ee0272f267797d5faeb0da1cfd98332bc5cd08f6993e"
        ]
    },
    {
        "label": "Orphan responses",
        "ids": [
            "0273c3b94a766b6a815e37a15f0b7b27ca6823935d67710977281c98991e8e7a",
            "f09c3934907207091588d0d02fd09707e7e16fb31feca08defb4147d763478e4",
            "09478e9bf3c1d18b27edda949b6735360fc683c3e7ce2577a71a476b7c3174f4",
            "35aa1dbb29d5c3bfee80a77a9363823c83c751a1a4def3e65a73c8d5353bd405",
            "f9e762bf16e2530a6cfbc5eab7c0c640863cd815068533598630e00242e695c1",
            "5bb58293b4f5938615a6124ed500e554e2e0bf9503c2f93ce97ff80717d5254a",
            "49975b031a4d9271d1dcd7ef0d6bcb282c1903d3a8c8034f0299e54bf40b4057",
            "fd81edbd2f026776e39fae19d2c53ecb914eb5c19d0cef8287b3c88b62a4325b",
            "8e3fb7f0510fb35ddd09c8f01b5fb51324f12c442c52795117e96079e5dfbab6",
            "79c921d16c1c32623a1abfdaff3b998cc90e6e0161352889774011d43f1b1283",
            "1fdbec5d55c19f8013f27d507ba8c2bf355717ecc0c0fdaaaf2229e7cc8a1c72",
            "32b158da93db5cbf2b9f3e980f1fc6d245a6fb1fa876366178c0644c085f95dd",
            "ce197bd8d68222d95441704348b07b95e6b52de99e4faff5ead7c8ab43fa07b8",
            "9ec77b41e61c6f12f958d626619e1354e4b02086d79a0eee2fbb784bbf9d4ac6",
            "30319135ea146e851189c64c9e937cb4990db551cba18a480b44d7ab93bd6fc6",
            "37eb9b50639d2914c1f38394b959d945fe916d9c275165dba069d85f8515d201",
            "8bf5d705a350a49e4c37696411c2cb0fce1da97e240f3af82090caf38d4c7c3e",
            "0ed4132b5a30e30718f6176c4b1f3c140f5453dc89e5ca2b220a07896d596dac",
            "2639a14487497c6dddc6791edd891bf1acbc5c51ebae8659503ee0bc3fa5385e",
            "8b740a0ddc3fe1b5c645a642bb38609af256dbcaf08520abe3a72c023a684daa",
            "9eab9c505afac35cc39f5b6511019b23eda74a3df513ea67c3cc6d932e5fc630",
            "15be8108a5b4e463dbd82dc420cee6a528e0b5d7aa04dcd651d32d96274e05de",
            "33ed31f05128f053c561b424d67339e1652d332047ff0c8d6436cc744f760f87",
            "ab2b3ec5bd24ccb77ea9d8df95f1c1d5e417613afd6056a1a293a82b9d761450",
            "53194848e5cd2bd326c85a9dc0fd4e8fce17869c56201a3c86855754e11ee90a",
            "3cab375b7a2e06b5709905018f66d1468afba14d2361b68832cfdcc18c059cc7",
            "e30294c3f23b3cfe9978633d7678aa8a25783509a1ea48b7775e87b3e4088d87",
            "d7c008e350099a8c7f557552005a088d3ef78555da1cf5ca110153fed89f2e6b",
            "0ac19beb59fc98cd2fc1c2a1365f51225a75c53c61a3a0369a43ed8a89636081",
            "e2cbbc662df9b91bafb2c472656e6cf7b849d741bbd78b0d0877e4d6c290f7e5",
            "5435c043162d6ad86a286292d343fa9bad4275eeb70a5d22e243be88647646a2",
            "e2e995f7c2670d386f0bb8c66b84aa59e5b4b2b82ba6e9b309c03f224d9dc7ff",
            "59a8abcc5bcc7e5199dc53feb8687004dea6569ecde8b7633ab9d474db039296",
            "6d418c1ccb384c2eb8b54d5b52b5e1e7d39cf7f62c753152c6f0436afe305dd2",
            "1584f0f954d4262bb816cbabb97ed37f952f60318124f5bb086c6f00bcfa7486",
            "455e8147abfbd50808e3c75d07b14ff5aa7d15877ac35b400149aedf0468a69c",
            "7660a5ae515857d656d75ba6f014bee6a086b752d36b311658ec239add43c134",
            "298d20bd3aa9a0ef3312037c2d9d730da24c02610005f0b421ce71f7ac00c02c",
            "42f678317796b7811c67ddd88dc2c6a503d83ed5e84ac1c15f93ca43decd62c6",
            "b006a54eab41f25c214fb7049457f55bf3b7cbc5fc49521d2496b8007535c755"
        ]
    },
    {
        "label": "McGavin responses",
        "ids": [
            "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29",
            "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18",
            "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270",
            "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7",
            "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92",
            "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272",
            "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd",
            "a2ae7b86748565442a93b9b5e3c7994a6b3cd1a608ead826252b7d9733bcdc0f",
            "f785165bff6fa574db3f32e4aa5b3cdb20004b67b1f5dabd9a1bcd0a1d7ec3a5",
            "28d35708ba829e204eae182abad42520f04bbefe4c9c8bc3c9d4c55010946909",
            "578b9da2a210e9c10151f38df495167c6978cf57c142b741ca845b2778512b80",
            "6e2d7fcec9e92e214242451c7ae09bdaa7c08e5ca6dd042eccf6f9c42fb62b49",
            "8bed79a7f3dabdd73ba4bf3fa8dab8fce8913a530ddacc6019d213ac91db9a1b",
            "e0cea45e1505a6701f35e75e45bca3725c3eef231eaf240e636a7481cf6440bb",
            "0bc0e35870371b5010204e4e18cfff49187c089f12de39d4876a5370995da21f",
            "d6544d9a7a1e3d3172a769639bb6eb845557019ecf5f430457be1afd7e704cec",
            "741b8ef57f73f6684cfa21be0148957fe96d6784ce335651309e876f06665fac",
            "37994a29775f232b4da12ced5a1c6a2c48420939b48cbbde0337716f0b0fca30",
            "294c367588e8ddb88fe25f61d950706ff50be137e6e60fcb7d8938e09a6d1a07",
            "95f96daf7f38481fbe6911130fe981d48368badecf041342f12964fbcfa22842",
            "4c704a1f769466d946afaff385059bb6d0372f7ca8d1643d19fa46f016c2e60e",
            "43cf53cdbb87658f3ed4d5f2bcce1a8dc7adb4cb3024e2e9b30d99e800dbda88"
        ]
    },
    {
        "label": "Hans responses",
        "ids": [
            "6c10d2ba0e828e641ba088333cd00872ed55527f173261030ab459e2e17960e6",
            "0df4c4de753e7d909d26bb5135a2ffdc3fbed2fc9ba829df4b08ee48c2694e23",
            "65bf1d88bf7b251c4573995a31e2d92fabc053568ed74fd766314451d115db8a",
            "2f4b7c897dd741055e1742b6cfdc14a50459f8424c3f0debcef3f3ad8f212ab8",
            "7a655a5330cab9ea6f495a1b77d2698bc0d2c20aa1dafba5e0c1c2bdf9a32c01",
            "b4bd9fb3f8e2d71b69015c075f7354fd628dc15afe39116370931ea48aff0ef8",
            "d2a5b45893657fbb2062b33dad1e7249b68edc3e57277bdce74b15b7227c4fd5",
            "19e72c00884b7cbcbaf1e59d210931663c9d43e6747b18d85cf32ae1e24f9b90",
            "8d49fa412d576c13ba36ecfb3ad6bea8a40e910c29eb8502933b8e74449c46c2",
            "81d9d12936453e900e5de26ee28fe3a1f2d730e12fc32397bd6689a1d70bbcef",
            "e722ee83296a0aff850a1c7bd1ad39d08820a196007c695ecb5c652c6ac0fd82",
            "9e350e3d14c98b1fa21caf0ce93210640c5d36253dbace34f47cd5edb9341ad5",
            "66858bf19ffb75a02bf826acfd510804c1efb026a7d3292ea1c29784209f761b",
            "c7c937d3bba7227be6b1ffec5f95db8819b6f1e33e1284f84abfdf17eff6daf8",
            "eeb97b3d359199c233d8763cda09940c500e86875558e4151f8ebd112f6178be",
            "b503b88dff663d5a7fa2781157c37da2e5a364c89cf0fe8209579953e6378dad",
            "8095965386be1d8ee9e027d022fea685bb341b2920ee54228a5de33ca79ed64f",
            "8296cff2314dc96a73657f913020932818f9faa35d74d2c6f3e0ec47b3f4bba6",
            "b2309bc57021b08a3e57bddcd1939f0f73e105eea131634931640332482425ee",
            "5ac0843167a915f05479cba7ef58f8bd6c87792e7ff150f5802ba9edd404cca1",
            "31f313983d32431473499ab47f5c4e195efc8725b6ce7aa990b5a27445782e0e",
            "a61dd1dc324cb864406188939eda3441079ee6c8cf6b942a7e1e52bca7f03477",
            "7ea1156dc54baa71b9d89b7b507cb7de8bafd1dee2507ac619849f013ecf926d",
            "bc10e2f03d382d02c5d6ceaed13cd0c7966ec2bd074280f6551332be71b02414",
            "0a1d5349685c1a2819c36991a7a903148c37ab833b6546012ec14c4d9116bae4",
            "691461a0174ce5664e9c501aab3567c74e2586cfff4d81552d48304d525739ff",
            "ed2d6e344bfc0ff4d9e008428224eae89e293d3dc2d615149dd816df0ab65022",
            "24e7a72a5cdb5eccb1d496603ee5100bc4d0121473ac0fb064a1079512f101d8",
            "cdfaed3a052f19e2ce08dcae5960e546aa065664b3b7771b7ea3be9cdaaf43ec",
            "dc1633d7c6e11cc59097b3e07e4337fd2f8e7f84efdc6fdea478f9b807c8667a",
            "481c5691ce960cb040832160eccf08ca61a7fbaf8862deb8e5055cbdefaeb432",
            "537caf2051e0f1a458063c9e30c5a1df042532446f26ce82dcd13fdd696d3c59",
            "1fc8b4304a990f2b860d6ba86464bda83dbb2f4effad278aba8750460647cee3"
        ]
    },
    {
        "label": "Skia responses",
        "ids": [
            "af20e72c7ac200464f487c1550e5d751485e227abbbb4a9964eb37b29b72b699",
            "adeacf6ef3a2f428b8216a6d1392b48d8b99d9546cfd1b44b2154fca7b6770d6",
            "4bfaf4b2af8dbcec5d839d0255cafe36560ddda4e39c6d7764d358f11cf32843",
            "8e553991f584487bea1bdad8b6e4b0a9941d5ea97f022f9969ea332e71f6a5e8",
            "f99e84e0b71243fde9a2ff61fde0e04fa768dd2b32eb04bc77f44d8d6235e9b8",
            "5770b8cf97b9e574a50d5049f755e738046bb54bfd9bd582dfcc7d992278b30f",
            "efae307c5cd2c5e565128ab123f2c0d5023c84d191c778f112c99d10cc4bcb1d"
        ]
    },
    {
        "label": "Skia (Orphan)",
        "ids": [
            "efb8250b012424d48d101948d24294b504a6327a762166edf473dafa3799a4ed",
            "229d9f10c9223e6545621f12a087c6eea630bf3fd4b6e61a0f6426fe5e9cac15",
            "722d9b3fbb63141a89ea937b520781140552120bd7e28b423225b5b9ec1b2c46",
            "5d497fb7ed762183ce8b6ac721a518f315c7c55d2336ee6053721eaf0ef8d55f",
            "463f847644d0187bc94af68dad20d33be8f1f5052706442a908045c25522c304",
            "07cf837764978d4678b8b5c6634fbb68d85f48e941dcfe2e393957605a485477",
            "2f9f48c86cd7544f41a736272e112cc7ca647a26221043ff5129fdb017fe45e8"
        ]
    },
    {
        "label": "Skia (McGavin)",
        "ids": [
            "1967d48d1bf7b5d76f203c7ff9b9742d087ff8ee220485f890c8da516fe5d1ae",
            "4273e143ca24393996da31ebb187fef9dcc5a8288bd086c0ca18f57ab7d80682",
            "d9974f635aa43972abae375ea95317ce406ba4e32096247f78439ce701b2e6de",
            "7a41ab5e7b46172732472a028dfd8e89943861fa682d7ba90c1d54f95b9ea0cf"
        ]
    },
    {
        "label": "Skia (Hans)",
        "ids": [
            "276b51a201fcbedd344a233b4b684fe3d6f9312762d7762c14466d5e148a9c63",
            "1c54451c9e0c5864b4c9c791fcac04e60dd57e3514ecb812f10f8268fbcf291c",
            "e8bbe9b78134a37a62c1d7214c381b817c6debb2955c0992ccffa08962002902"
        ]
    },
    {
        "label": "Banshee screams",
        "ids": [
            "79e376fb34a8e431e05b4c1d756ad23064660d440946482736b5369f047400f5",
            "d208fbff960a89a1c0787a9d12968b09de7533209c01d90ff049439a7df66472"
        ]
    }
];
    const levels = [
    {
        "label": "Level 1 \u00b7 Unintelligible sounds",
        "ids": [
            "f654bbbf634f84902a3f5e2e45b971c361e084882823696ea068d6f3f116e97c",
            "75bf5b70ab980bd0aae4421f99b450a7864894abaf5eb62f8c786acbf01a0715",
            "ee35822f25feaf2fad0ffe286a75b344e63907c70a582a8004dfed5a0de7f918",
            "bb79b3bdfb38dcc0504c46eca02444fe99fce6133afd13e650e29358679c0129",
            "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29",
            "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18",
            "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270",
            "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7",
            "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92",
            "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272",
            "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd",
            "09478e9bf3c1d18b27edda949b6735360fc683c3e7ce2577a71a476b7c3174f4",
            "35aa1dbb29d5c3bfee80a77a9363823c83c751a1a4def3e65a73c8d5353bd405",
            "f9e762bf16e2530a6cfbc5eab7c0c640863cd815068533598630e00242e695c1",
            "3cab375b7a2e06b5709905018f66d1468afba14d2361b68832cfdcc18c059cc7",
            "e30294c3f23b3cfe9978633d7678aa8a25783509a1ea48b7775e87b3e4088d87",
            "b503b88dff663d5a7fa2781157c37da2e5a364c89cf0fe8209579953e6378dad",
            "b2309bc57021b08a3e57bddcd1939f0f73e105eea131634931640332482425ee",
            "5ac0843167a915f05479cba7ef58f8bd6c87792e7ff150f5802ba9edd404cca1"
        ]
    },
    {
        "label": "Level 2 \u00b7 Single words",
        "ids": [
            "69132a7f01365ff51f8d224ada738147cce993b7ca329c50d7f5df977b652f78",
            "1af8bea228f65433b84e9e2c4f1c8d4bd8d98ab390dc95b6c13f61d8e91a7fff",
            "64e41f2b7e4c75d1c1167df7446f22a670a11236ebb19cfabc25208b62267dad",
            "b8a01b0733e4949095eb55e24a0093e21683df0c3855d092cd20bb6176b50bf7",
            "0273c3b94a766b6a815e37a15f0b7b27ca6823935d67710977281c98991e8e7a",
            "f09c3934907207091588d0d02fd09707e7e16fb31feca08defb4147d763478e4",
            "5bb58293b4f5938615a6124ed500e554e2e0bf9503c2f93ce97ff80717d5254a",
            "49975b031a4d9271d1dcd7ef0d6bcb282c1903d3a8c8034f0299e54bf40b4057",
            "fd81edbd2f026776e39fae19d2c53ecb914eb5c19d0cef8287b3c88b62a4325b",
            "53194848e5cd2bd326c85a9dc0fd4e8fce17869c56201a3c86855754e11ee90a",
            "d7c008e350099a8c7f557552005a088d3ef78555da1cf5ca110153fed89f2e6b",
            "0ac19beb59fc98cd2fc1c2a1365f51225a75c53c61a3a0369a43ed8a89636081",
            "e2cbbc662df9b91bafb2c472656e6cf7b849d741bbd78b0d0877e4d6c290f7e5",
            "5435c043162d6ad86a286292d343fa9bad4275eeb70a5d22e243be88647646a2",
            "e2e995f7c2670d386f0bb8c66b84aa59e5b4b2b82ba6e9b309c03f224d9dc7ff",
            "28d35708ba829e204eae182abad42520f04bbefe4c9c8bc3c9d4c55010946909",
            "8bed79a7f3dabdd73ba4bf3fa8dab8fce8913a530ddacc6019d213ac91db9a1b",
            "e0cea45e1505a6701f35e75e45bca3725c3eef231eaf240e636a7481cf6440bb",
            "0bc0e35870371b5010204e4e18cfff49187c089f12de39d4876a5370995da21f",
            "741b8ef57f73f6684cfa21be0148957fe96d6784ce335651309e876f06665fac",
            "95f96daf7f38481fbe6911130fe981d48368badecf041342f12964fbcfa22842",
            "7a655a5330cab9ea6f495a1b77d2698bc0d2c20aa1dafba5e0c1c2bdf9a32c01",
            "d2a5b45893657fbb2062b33dad1e7249b68edc3e57277bdce74b15b7227c4fd5",
            "e722ee83296a0aff850a1c7bd1ad39d08820a196007c695ecb5c652c6ac0fd82",
            "9e350e3d14c98b1fa21caf0ce93210640c5d36253dbace34f47cd5edb9341ad5",
            "eeb97b3d359199c233d8763cda09940c500e86875558e4151f8ebd112f6178be",
            "8095965386be1d8ee9e027d022fea685bb341b2920ee54228a5de33ca79ed64f",
            "a61dd1dc324cb864406188939eda3441079ee6c8cf6b942a7e1e52bca7f03477",
            "7ea1156dc54baa71b9d89b7b507cb7de8bafd1dee2507ac619849f013ecf926d",
            "ed2d6e344bfc0ff4d9e008428224eae89e293d3dc2d615149dd816df0ab65022",
            "24e7a72a5cdb5eccb1d496603ee5100bc4d0121473ac0fb064a1079512f101d8",
            "481c5691ce960cb040832160eccf08ca61a7fbaf8862deb8e5055cbdefaeb432",
            "537caf2051e0f1a458063c9e30c5a1df042532446f26ce82dcd13fdd696d3c59",
            "1fc8b4304a990f2b860d6ba86464bda83dbb2f4effad278aba8750460647cee3"
        ]
    },
    {
        "label": "Level 3 \u00b7 Full phrases",
        "ids": [
            "2cbaa993dfc5d92d53bbc019a141ced50fcf269e12b25c63cf5c2b968182f5ce",
            "82bb0e9db04c1f02c9c8ef7f5650429f0512b353b8d5c06caeaabc34da64c354",
            "84aba9bed387a72c96150035f7215c05e56ce97de585e1cd8bfd65a627f74eb4",
            "cf5b8c9ce4a255ad25979ea177460be1956e79f9c3fdd4b0b8bb7d24b19e9e3a",
            "91b4a6232856691c62f9bc72af4424f10d4a63e0ace1ddc21df00285526ad8f0",
            "b74a163bd88cecf3b6c5bc8ef47b907ff9f5a994001fc7961dbb0f8e1f6dace8",
            "a6a009d033552fd81869bc7c368160cda006f3f10db8516479e8e144e78b7334",
            "b19f3a7b163eda3b06b6cf74ea95bc34951bc8ab914c71645bcafe585bf99fc9",
            "7be73049ddb9f8f76d9c3a20e8f25ade33ad06bf0b1e5ba9551db69b0238b5f1",
            "1325a89973b9b39e8f0dec4f6cf921a9ed127858ba91d50a32d69553ffbaa4da",
            "8c3aa74e100d2397bedbdd876a2d716c51959bde3957d1e79f8805de8693953d",
            "2e57da15d05309e7d3d65bdfeb12b1e945d65185455127297579934603899148",
            "62604195d9165415c4def9310d482a4d7999e3e0ca059512331e3e7eb97786ea",
            "b6bb497d4b87fcb9f7f429858ac72517409e89754daf5b69058aa27537326d6f",
            "cdd18a01446af3c49715fed5766edeeb8ab435e9d27dfefc9ca092dec8a549f6",
            "5909feae6865d0ff9d3bc5a2ba82504bf9c77321966775b093a6d6e7f57fcc3b",
            "ff42717d2eea31ba138a8b7e89eef9e089c4343369ddc1baae9e4f8b3e8c4f94",
            "6a90bcdf607cb4c250585ed14791070a53f2cc6c39eeb71b1e964b6197fdef55",
            "c96b0fda1e3fc2754c0d261dec7acdbee2c16cfc3b7ca530fce94bade3935e53",
            "29feb08f45663a47d195ee0272f267797d5faeb0da1cfd98332bc5cd08f6993e",
            "8e3fb7f0510fb35ddd09c8f01b5fb51324f12c442c52795117e96079e5dfbab6",
            "79c921d16c1c32623a1abfdaff3b998cc90e6e0161352889774011d43f1b1283",
            "1fdbec5d55c19f8013f27d507ba8c2bf355717ecc0c0fdaaaf2229e7cc8a1c72",
            "32b158da93db5cbf2b9f3e980f1fc6d245a6fb1fa876366178c0644c085f95dd",
            "ce197bd8d68222d95441704348b07b95e6b52de99e4faff5ead7c8ab43fa07b8",
            "9ec77b41e61c6f12f958d626619e1354e4b02086d79a0eee2fbb784bbf9d4ac6",
            "30319135ea146e851189c64c9e937cb4990db551cba18a480b44d7ab93bd6fc6",
            "37eb9b50639d2914c1f38394b959d945fe916d9c275165dba069d85f8515d201",
            "8bf5d705a350a49e4c37696411c2cb0fce1da97e240f3af82090caf38d4c7c3e",
            "0ed4132b5a30e30718f6176c4b1f3c140f5453dc89e5ca2b220a07896d596dac",
            "2639a14487497c6dddc6791edd891bf1acbc5c51ebae8659503ee0bc3fa5385e",
            "8b740a0ddc3fe1b5c645a642bb38609af256dbcaf08520abe3a72c023a684daa",
            "9eab9c505afac35cc39f5b6511019b23eda74a3df513ea67c3cc6d932e5fc630",
            "15be8108a5b4e463dbd82dc420cee6a528e0b5d7aa04dcd651d32d96274e05de",
            "33ed31f05128f053c561b424d67339e1652d332047ff0c8d6436cc744f760f87",
            "ab2b3ec5bd24ccb77ea9d8df95f1c1d5e417613afd6056a1a293a82b9d761450",
            "59a8abcc5bcc7e5199dc53feb8687004dea6569ecde8b7633ab9d474db039296",
            "6d418c1ccb384c2eb8b54d5b52b5e1e7d39cf7f62c753152c6f0436afe305dd2",
            "1584f0f954d4262bb816cbabb97ed37f952f60318124f5bb086c6f00bcfa7486",
            "455e8147abfbd50808e3c75d07b14ff5aa7d15877ac35b400149aedf0468a69c",
            "7660a5ae515857d656d75ba6f014bee6a086b752d36b311658ec239add43c134",
            "298d20bd3aa9a0ef3312037c2d9d730da24c02610005f0b421ce71f7ac00c02c",
            "42f678317796b7811c67ddd88dc2c6a503d83ed5e84ac1c15f93ca43decd62c6",
            "b006a54eab41f25c214fb7049457f55bf3b7cbc5fc49521d2496b8007535c755",
            "a2ae7b86748565442a93b9b5e3c7994a6b3cd1a608ead826252b7d9733bcdc0f",
            "f785165bff6fa574db3f32e4aa5b3cdb20004b67b1f5dabd9a1bcd0a1d7ec3a5",
            "578b9da2a210e9c10151f38df495167c6978cf57c142b741ca845b2778512b80",
            "6e2d7fcec9e92e214242451c7ae09bdaa7c08e5ca6dd042eccf6f9c42fb62b49",
            "d6544d9a7a1e3d3172a769639bb6eb845557019ecf5f430457be1afd7e704cec",
            "37994a29775f232b4da12ced5a1c6a2c48420939b48cbbde0337716f0b0fca30",
            "294c367588e8ddb88fe25f61d950706ff50be137e6e60fcb7d8938e09a6d1a07",
            "4c704a1f769466d946afaff385059bb6d0372f7ca8d1643d19fa46f016c2e60e",
            "43cf53cdbb87658f3ed4d5f2bcce1a8dc7adb4cb3024e2e9b30d99e800dbda88",
            "6c10d2ba0e828e641ba088333cd00872ed55527f173261030ab459e2e17960e6",
            "0df4c4de753e7d909d26bb5135a2ffdc3fbed2fc9ba829df4b08ee48c2694e23",
            "65bf1d88bf7b251c4573995a31e2d92fabc053568ed74fd766314451d115db8a",
            "2f4b7c897dd741055e1742b6cfdc14a50459f8424c3f0debcef3f3ad8f212ab8",
            "b4bd9fb3f8e2d71b69015c075f7354fd628dc15afe39116370931ea48aff0ef8",
            "19e72c00884b7cbcbaf1e59d210931663c9d43e6747b18d85cf32ae1e24f9b90",
            "8d49fa412d576c13ba36ecfb3ad6bea8a40e910c29eb8502933b8e74449c46c2",
            "81d9d12936453e900e5de26ee28fe3a1f2d730e12fc32397bd6689a1d70bbcef",
            "66858bf19ffb75a02bf826acfd510804c1efb026a7d3292ea1c29784209f761b",
            "c7c937d3bba7227be6b1ffec5f95db8819b6f1e33e1284f84abfdf17eff6daf8",
            "8296cff2314dc96a73657f913020932818f9faa35d74d2c6f3e0ec47b3f4bba6",
            "31f313983d32431473499ab47f5c4e195efc8725b6ce7aa990b5a27445782e0e",
            "bc10e2f03d382d02c5d6ceaed13cd0c7966ec2bd074280f6551332be71b02414",
            "0a1d5349685c1a2819c36991a7a903148c37ab833b6546012ec14c4d9116bae4",
            "691461a0174ce5664e9c501aab3567c74e2586cfff4d81552d48304d525739ff",
            "cdfaed3a052f19e2ce08dcae5960e546aa065664b3b7771b7ea3be9cdaaf43ec",
            "dc1633d7c6e11cc59097b3e07e4337fd2f8e7f84efdc6fdea478f9b807c8667a"
        ]
    }
];
    const mp3Aliases = {
    "db284a901c63c78989e5e62b88ff33822439f8c94d5b6a30fb4f6dfc657dde2e": "f654bbbf634f84902a3f5e2e45b971c361e084882823696ea068d6f3f116e97c",
    "5de262dcbf606f78094ccc6698b8f85b69f7742b5ff3c0876e40d3c8cf6db68d": "75bf5b70ab980bd0aae4421f99b450a7864894abaf5eb62f8c786acbf01a0715",
    "5388548efeaf784188f7956bda1cfe813c8c5f98669222bd1aa31dcf9f367a64": "ee35822f25feaf2fad0ffe286a75b344e63907c70a582a8004dfed5a0de7f918",
    "0aa2567404922385e5477e20f56d51b5a3d0f411195a0fb6ed0682d4b63d4d2c": "bb79b3bdfb38dcc0504c46eca02444fe99fce6133afd13e650e29358679c0129",
    "a5f202eb0ecddfc13608750267350dfc7dd0b4a57e0f3744c69129bac223a411": "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29",
    "77b268713e1b9964b776b05925843c8096d4e0330c7d58bbae8e7430080dcc0a": "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18",
    "24acb23239249bb4863efb487d19c5695716c98c6fc143673848b96bf7eb2b19": "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270",
    "2d811f08e77f7deb97433e55195dbcf9aa222d1363c269be9f71bb8a5cd6459b": "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7",
    "3d49a5b2c73e2063224485a873d9dc271e72c0b0b650584e8d52209219170182": "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92",
    "516a2022dd8615a252793982861e89e8f7f4630f1e819a53892e6220c10f820b": "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272",
    "782f2b6634e4c9b4ac5ffebd19a11066ac7a56e966e9b9122f07c1108039e7ef": "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd",
    "28593e61f93c434daac522ecc138dd5baf5b08291d90b8ce39b74331c0cea8b4": "2cbaa993dfc5d92d53bbc019a141ced50fcf269e12b25c63cf5c2b968182f5ce",
    "e08ff5653f260b98c75e6e502e0fc254ab7d89c499866f8dc4037e2054e69032": "82bb0e9db04c1f02c9c8ef7f5650429f0512b353b8d5c06caeaabc34da64c354",
    "57c367520204089038af7deaea86ac409a8777910c04bba402c1c3556fc5c43c": "69132a7f01365ff51f8d224ada738147cce993b7ca329c50d7f5df977b652f78",
    "96798c70d0cb54439fa24eda2ae7d0b016ce2816bf810f5e5721a811142c7819": "84aba9bed387a72c96150035f7215c05e56ce97de585e1cd8bfd65a627f74eb4",
    "58b3f466579edb79efd5d958c71e31a24a04d9c88bd5f377b529734c3a4ec95c": "cf5b8c9ce4a255ad25979ea177460be1956e79f9c3fdd4b0b8bb7d24b19e9e3a",
    "3c206f7d4098bc520a18b26956e8cbf4898765bc2e69a704cb9a855ac939fba6": "91b4a6232856691c62f9bc72af4424f10d4a63e0ace1ddc21df00285526ad8f0",
    "658b9b94bc54885cae41e21872d5139368154d82518654eb034c97bb1cfe192f": "b74a163bd88cecf3b6c5bc8ef47b907ff9f5a994001fc7961dbb0f8e1f6dace8",
    "5a34191d11e616f174423bd71501167c4e77498f54d0069d11f1ca84f9b3fdb0": "a6a009d033552fd81869bc7c368160cda006f3f10db8516479e8e144e78b7334",
    "4195cbc730fd2cd0667be2c4b092fd6f1242f61a28539d8f758003041381242c": "1af8bea228f65433b84e9e2c4f1c8d4bd8d98ab390dc95b6c13f61d8e91a7fff",
    "8b843bda271d3b2577994dbd17468350af24bc827d3dd192d5b81d78c96bc21c": "b19f3a7b163eda3b06b6cf74ea95bc34951bc8ab914c71645bcafe585bf99fc9",
    "295e85a1430f5576b2376eda72c794ddfe7a07cfe2999b8a1bec78a36582adb7": "7be73049ddb9f8f76d9c3a20e8f25ade33ad06bf0b1e5ba9551db69b0238b5f1",
    "7664e180aec4aeb9c0462c3617267c90571d8786afa5d23c485a8e4bb63ce18f": "1325a89973b9b39e8f0dec4f6cf921a9ed127858ba91d50a32d69553ffbaa4da",
    "a66a764412336197999d49e6152916ab4dd34d414390fde905c12f77ed9dd0db": "8c3aa74e100d2397bedbdd876a2d716c51959bde3957d1e79f8805de8693953d",
    "1680ceef06a8fe24ee242d4627aa7e2bffa432dbd9294b4b7cf044d4c7b19361": "2e57da15d05309e7d3d65bdfeb12b1e945d65185455127297579934603899148",
    "d7bc83a0f7eb86d7d5b3f6c9f5200dfae1edbbabef643bedc275cfb85ee9eb79": "62604195d9165415c4def9310d482a4d7999e3e0ca059512331e3e7eb97786ea",
    "59d468d1861c1fca3a2f2fce37e1192fe9100a9560fc3a68aa30fa0f5be5a8cf": "b6bb497d4b87fcb9f7f429858ac72517409e89754daf5b69058aa27537326d6f",
    "b53f253a5d0408186f9a1991e5add5d3eb711c4a7ddc4a049f118f4f04716e18": "64e41f2b7e4c75d1c1167df7446f22a670a11236ebb19cfabc25208b62267dad",
    "fa6186410ef7c6ccee05446fbd8a0573de145043bd6a086ad74c5b6ed955114e": "cdd18a01446af3c49715fed5766edeeb8ab435e9d27dfefc9ca092dec8a549f6",
    "206f7329fd175ddad3ed0e4960a44050609fdec5b5cb13173c0f9003397eff3a": "b8a01b0733e4949095eb55e24a0093e21683df0c3855d092cd20bb6176b50bf7",
    "3e2f71037010efeda8feea6f9e7b6a06e56acc109a41a9d30e984618a4d7c265": "5909feae6865d0ff9d3bc5a2ba82504bf9c77321966775b093a6d6e7f57fcc3b",
    "d02dbeeac61e7f080d97a508bb78e282a7fd15acedfc6c2958263fd458506cb3": "ff42717d2eea31ba138a8b7e89eef9e089c4343369ddc1baae9e4f8b3e8c4f94",
    "b0611927ac55c399076e9af455f41b17048c5ca87e3cca2b35d2e52ac3b1cc4e": "6a90bcdf607cb4c250585ed14791070a53f2cc6c39eeb71b1e964b6197fdef55",
    "ce5da427e94de47a4f8984a7bb728738336108ec10071c0ea3a79caf3c5a6729": "c96b0fda1e3fc2754c0d261dec7acdbee2c16cfc3b7ca530fce94bade3935e53",
    "86945dd413f985ed8e70bb5035cdd6d54918ea11f9a9ee51c6329acc4a79370d": "29feb08f45663a47d195ee0272f267797d5faeb0da1cfd98332bc5cd08f6993e",
    "2256298da09bb1d5fa612e7478a11f105f3225e50a30c759ba06c2b4f4c294aa": "79e376fb34a8e431e05b4c1d756ad23064660d440946482736b5369f047400f5",
    "7b631000ff5378ff01c49a458a4d9f5040cc93119e75eadfe372acc5a024d970": "d208fbff960a89a1c0787a9d12968b09de7533209c01d90ff049439a7df66472",
    "df786ffc199df3b3cf0c8679df7f46f3a3da5b30e15c49b2419a974cd0244ab1": "af20e72c7ac200464f487c1550e5d751485e227abbbb4a9964eb37b29b72b699",
    "3c67fda9814add4b7b0669b516b7eff05d2d3e8f95388fb4c6084bfe936fb50e": "adeacf6ef3a2f428b8216a6d1392b48d8b99d9546cfd1b44b2154fca7b6770d6",
    "d0ef5dbdc5be16cd34a16396e6a07090e0e82c50128d205b01de90715cff6a17": "4bfaf4b2af8dbcec5d839d0255cafe36560ddda4e39c6d7764d358f11cf32843",
    "9485eba7dfe8c5b37487292eada8cf5fa8956902e8d32a38e8b7edd6609551e8": "8e553991f584487bea1bdad8b6e4b0a9941d5ea97f022f9969ea332e71f6a5e8",
    "2683bfb9ad83add7868f67ea50ac7ddb33a82c8681083524b52bc26d6ebb3105": "f99e84e0b71243fde9a2ff61fde0e04fa768dd2b32eb04bc77f44d8d6235e9b8",
    "42b8727e2e64a6f7f3281fc8b50ce0ee13c7ed08ab1dd6b818ad07bd23c312d8": "5770b8cf97b9e574a50d5049f755e738046bb54bfd9bd582dfcc7d992278b30f",
    "b6192ef4e37de11d1841e2b8e18912c28cfcff5787f701b9c4cedd7fd849963c": "efae307c5cd2c5e565128ab123f2c0d5023c84d191c778f112c99d10cc4bcb1d"
};
    const byId = new Map(records.map(record => [record.id, record]));
    const bundled = Object.freeze({
    "f654bbbf634f84902a3f5e2e45b971c361e084882823696ea068d6f3f116e97c": "response-clips/response-001.mp3",
    "75bf5b70ab980bd0aae4421f99b450a7864894abaf5eb62f8c786acbf01a0715": "response-clips/response-002.mp3",
    "ee35822f25feaf2fad0ffe286a75b344e63907c70a582a8004dfed5a0de7f918": "response-clips/response-003.mp3",
    "bb79b3bdfb38dcc0504c46eca02444fe99fce6133afd13e650e29358679c0129": "response-clips/response-004.mp3",
    "e58a4ad0a50cdffe3ad12f0dd6854f49dc03264b06c93cff47497d855479ff29": "response-clips/response-005.mp3",
    "4b722c6b5af0dd6ae9097ec2e5f7974948878a5ab0a805b2098ee1b46d5a9e18": "response-clips/response-006.mp3",
    "982a3d522b566124ea81dd69e001231ad779c86d57be54ff16c31ce2cc084270": "response-clips/response-007.mp3",
    "25234fc97e4cbd5948c03f27d72271e2ac20285fcbb1a2a2d8eafe056479acf7": "response-clips/response-008.mp3",
    "fe2edc9a77552d4106af50582000e9ad6c78420b9faf53c4662387efc4e58d92": "response-clips/response-009.mp3",
    "80afc12678bf3e81d0a2d261c05f9c1900d17531dc4b3d9e2d7bde869b02f272": "response-clips/response-010.mp3",
    "604fa477e5e2db655fa6550ee3da27104631df1b3b1a75683ed0d3b3ae01f7fd": "response-clips/response-011.mp3",
    "2cbaa993dfc5d92d53bbc019a141ced50fcf269e12b25c63cf5c2b968182f5ce": "response-clips/response-012.mp3",
    "82bb0e9db04c1f02c9c8ef7f5650429f0512b353b8d5c06caeaabc34da64c354": "response-clips/response-013.mp3",
    "69132a7f01365ff51f8d224ada738147cce993b7ca329c50d7f5df977b652f78": "response-clips/response-014.mp3",
    "84aba9bed387a72c96150035f7215c05e56ce97de585e1cd8bfd65a627f74eb4": "response-clips/response-015.mp3",
    "cf5b8c9ce4a255ad25979ea177460be1956e79f9c3fdd4b0b8bb7d24b19e9e3a": "response-clips/response-016.mp3",
    "91b4a6232856691c62f9bc72af4424f10d4a63e0ace1ddc21df00285526ad8f0": "response-clips/response-017.mp3",
    "b74a163bd88cecf3b6c5bc8ef47b907ff9f5a994001fc7961dbb0f8e1f6dace8": "response-clips/response-018.mp3",
    "a6a009d033552fd81869bc7c368160cda006f3f10db8516479e8e144e78b7334": "response-clips/response-019.mp3",
    "1af8bea228f65433b84e9e2c4f1c8d4bd8d98ab390dc95b6c13f61d8e91a7fff": "response-clips/response-020.mp3",
    "b19f3a7b163eda3b06b6cf74ea95bc34951bc8ab914c71645bcafe585bf99fc9": "response-clips/response-021.mp3",
    "7be73049ddb9f8f76d9c3a20e8f25ade33ad06bf0b1e5ba9551db69b0238b5f1": "response-clips/response-022.mp3",
    "1325a89973b9b39e8f0dec4f6cf921a9ed127858ba91d50a32d69553ffbaa4da": "response-clips/response-023.mp3",
    "8c3aa74e100d2397bedbdd876a2d716c51959bde3957d1e79f8805de8693953d": "response-clips/response-024.mp3",
    "2e57da15d05309e7d3d65bdfeb12b1e945d65185455127297579934603899148": "response-clips/response-025.mp3",
    "62604195d9165415c4def9310d482a4d7999e3e0ca059512331e3e7eb97786ea": "response-clips/response-026.mp3",
    "b6bb497d4b87fcb9f7f429858ac72517409e89754daf5b69058aa27537326d6f": "response-clips/response-027.mp3",
    "64e41f2b7e4c75d1c1167df7446f22a670a11236ebb19cfabc25208b62267dad": "response-clips/response-028.mp3",
    "cdd18a01446af3c49715fed5766edeeb8ab435e9d27dfefc9ca092dec8a549f6": "response-clips/response-029.mp3",
    "b8a01b0733e4949095eb55e24a0093e21683df0c3855d092cd20bb6176b50bf7": "response-clips/response-030.mp3",
    "79e376fb34a8e431e05b4c1d756ad23064660d440946482736b5369f047400f5": "response-clips/response-145.mp3",
    "d208fbff960a89a1c0787a9d12968b09de7533209c01d90ff049439a7df66472": "response-clips/response-146.mp3",
    "af20e72c7ac200464f487c1550e5d751485e227abbbb4a9964eb37b29b72b699": "response-clips/response-124.mp3",
    "adeacf6ef3a2f428b8216a6d1392b48d8b99d9546cfd1b44b2154fca7b6770d6": "response-clips/response-125.mp3",
    "4bfaf4b2af8dbcec5d839d0255cafe36560ddda4e39c6d7764d358f11cf32843": "response-clips/response-126.mp3",
    "8e553991f584487bea1bdad8b6e4b0a9941d5ea97f022f9969ea332e71f6a5e8": "response-clips/response-127.mp3",
    "f99e84e0b71243fde9a2ff61fde0e04fa768dd2b32eb04bc77f44d8d6235e9b8": "response-clips/response-128.mp3",
    "5770b8cf97b9e574a50d5049f755e738046bb54bfd9bd582dfcc7d992278b30f": "response-clips/response-129.mp3",
    "efae307c5cd2c5e565128ab123f2c0d5023c84d191c778f112c99d10cc4bcb1d": "response-clips/response-130.mp3",
    "5909feae6865d0ff9d3bc5a2ba82504bf9c77321966775b093a6d6e7f57fcc3b": "response-clips/response-031.mp3",
    "ff42717d2eea31ba138a8b7e89eef9e089c4343369ddc1baae9e4f8b3e8c4f94": "response-clips/response-032.mp3",
    "6a90bcdf607cb4c250585ed14791070a53f2cc6c39eeb71b1e964b6197fdef55": "response-clips/response-033.mp3",
    "c96b0fda1e3fc2754c0d261dec7acdbee2c16cfc3b7ca530fce94bade3935e53": "response-clips/response-034.mp3",
    "29feb08f45663a47d195ee0272f267797d5faeb0da1cfd98332bc5cd08f6993e": "response-clips/response-035.mp3",
    "0273c3b94a766b6a815e37a15f0b7b27ca6823935d67710977281c98991e8e7a": "response-clips/response-036.mp3",
    "f09c3934907207091588d0d02fd09707e7e16fb31feca08defb4147d763478e4": "response-clips/response-037.mp3",
    "09478e9bf3c1d18b27edda949b6735360fc683c3e7ce2577a71a476b7c3174f4": "response-clips/response-038.mp3",
    "35aa1dbb29d5c3bfee80a77a9363823c83c751a1a4def3e65a73c8d5353bd405": "response-clips/response-039.mp3",
    "f9e762bf16e2530a6cfbc5eab7c0c640863cd815068533598630e00242e695c1": "response-clips/response-040.mp3",
    "5bb58293b4f5938615a6124ed500e554e2e0bf9503c2f93ce97ff80717d5254a": "response-clips/response-041.mp3",
    "49975b031a4d9271d1dcd7ef0d6bcb282c1903d3a8c8034f0299e54bf40b4057": "response-clips/response-042.mp3",
    "fd81edbd2f026776e39fae19d2c53ecb914eb5c19d0cef8287b3c88b62a4325b": "response-clips/response-043.mp3",
    "8e3fb7f0510fb35ddd09c8f01b5fb51324f12c442c52795117e96079e5dfbab6": "response-clips/response-044.mp3",
    "79c921d16c1c32623a1abfdaff3b998cc90e6e0161352889774011d43f1b1283": "response-clips/response-045.mp3",
    "1fdbec5d55c19f8013f27d507ba8c2bf355717ecc0c0fdaaaf2229e7cc8a1c72": "response-clips/response-046.mp3",
    "32b158da93db5cbf2b9f3e980f1fc6d245a6fb1fa876366178c0644c085f95dd": "response-clips/response-047.mp3",
    "ce197bd8d68222d95441704348b07b95e6b52de99e4faff5ead7c8ab43fa07b8": "response-clips/response-048.mp3",
    "9ec77b41e61c6f12f958d626619e1354e4b02086d79a0eee2fbb784bbf9d4ac6": "response-clips/response-049.mp3",
    "30319135ea146e851189c64c9e937cb4990db551cba18a480b44d7ab93bd6fc6": "response-clips/response-050.mp3",
    "37eb9b50639d2914c1f38394b959d945fe916d9c275165dba069d85f8515d201": "response-clips/response-051.mp3",
    "8bf5d705a350a49e4c37696411c2cb0fce1da97e240f3af82090caf38d4c7c3e": "response-clips/response-052.mp3",
    "0ed4132b5a30e30718f6176c4b1f3c140f5453dc89e5ca2b220a07896d596dac": "response-clips/response-053.mp3",
    "2639a14487497c6dddc6791edd891bf1acbc5c51ebae8659503ee0bc3fa5385e": "response-clips/response-054.mp3",
    "8b740a0ddc3fe1b5c645a642bb38609af256dbcaf08520abe3a72c023a684daa": "response-clips/response-055.mp3",
    "9eab9c505afac35cc39f5b6511019b23eda74a3df513ea67c3cc6d932e5fc630": "response-clips/response-056.mp3",
    "15be8108a5b4e463dbd82dc420cee6a528e0b5d7aa04dcd651d32d96274e05de": "response-clips/response-057.mp3",
    "33ed31f05128f053c561b424d67339e1652d332047ff0c8d6436cc744f760f87": "response-clips/response-058.mp3",
    "ab2b3ec5bd24ccb77ea9d8df95f1c1d5e417613afd6056a1a293a82b9d761450": "response-clips/response-059.mp3",
    "53194848e5cd2bd326c85a9dc0fd4e8fce17869c56201a3c86855754e11ee90a": "response-clips/response-060.mp3",
    "3cab375b7a2e06b5709905018f66d1468afba14d2361b68832cfdcc18c059cc7": "response-clips/response-061.mp3",
    "e30294c3f23b3cfe9978633d7678aa8a25783509a1ea48b7775e87b3e4088d87": "response-clips/response-062.mp3",
    "d7c008e350099a8c7f557552005a088d3ef78555da1cf5ca110153fed89f2e6b": "response-clips/response-063.mp3",
    "0ac19beb59fc98cd2fc1c2a1365f51225a75c53c61a3a0369a43ed8a89636081": "response-clips/response-064.mp3",
    "e2cbbc662df9b91bafb2c472656e6cf7b849d741bbd78b0d0877e4d6c290f7e5": "response-clips/response-065.mp3",
    "5435c043162d6ad86a286292d343fa9bad4275eeb70a5d22e243be88647646a2": "response-clips/response-066.mp3",
    "e2e995f7c2670d386f0bb8c66b84aa59e5b4b2b82ba6e9b309c03f224d9dc7ff": "response-clips/response-067.mp3",
    "59a8abcc5bcc7e5199dc53feb8687004dea6569ecde8b7633ab9d474db039296": "response-clips/response-068.mp3",
    "6d418c1ccb384c2eb8b54d5b52b5e1e7d39cf7f62c753152c6f0436afe305dd2": "response-clips/response-069.mp3",
    "1584f0f954d4262bb816cbabb97ed37f952f60318124f5bb086c6f00bcfa7486": "response-clips/response-070.mp3",
    "455e8147abfbd50808e3c75d07b14ff5aa7d15877ac35b400149aedf0468a69c": "response-clips/response-071.mp3",
    "7660a5ae515857d656d75ba6f014bee6a086b752d36b311658ec239add43c134": "response-clips/response-072.mp3",
    "298d20bd3aa9a0ef3312037c2d9d730da24c02610005f0b421ce71f7ac00c02c": "response-clips/response-073.mp3",
    "42f678317796b7811c67ddd88dc2c6a503d83ed5e84ac1c15f93ca43decd62c6": "response-clips/response-074.mp3",
    "b006a54eab41f25c214fb7049457f55bf3b7cbc5fc49521d2496b8007535c755": "response-clips/response-075.mp3",
    "a2ae7b86748565442a93b9b5e3c7994a6b3cd1a608ead826252b7d9733bcdc0f": "response-clips/response-076.mp3",
    "f785165bff6fa574db3f32e4aa5b3cdb20004b67b1f5dabd9a1bcd0a1d7ec3a5": "response-clips/response-077.mp3",
    "28d35708ba829e204eae182abad42520f04bbefe4c9c8bc3c9d4c55010946909": "response-clips/response-078.mp3",
    "578b9da2a210e9c10151f38df495167c6978cf57c142b741ca845b2778512b80": "response-clips/response-079.mp3",
    "6e2d7fcec9e92e214242451c7ae09bdaa7c08e5ca6dd042eccf6f9c42fb62b49": "response-clips/response-080.mp3",
    "8bed79a7f3dabdd73ba4bf3fa8dab8fce8913a530ddacc6019d213ac91db9a1b": "response-clips/response-081.mp3",
    "e0cea45e1505a6701f35e75e45bca3725c3eef231eaf240e636a7481cf6440bb": "response-clips/response-082.mp3",
    "0bc0e35870371b5010204e4e18cfff49187c089f12de39d4876a5370995da21f": "response-clips/response-083.mp3",
    "d6544d9a7a1e3d3172a769639bb6eb845557019ecf5f430457be1afd7e704cec": "response-clips/response-084.mp3",
    "741b8ef57f73f6684cfa21be0148957fe96d6784ce335651309e876f06665fac": "response-clips/response-085.mp3",
    "37994a29775f232b4da12ced5a1c6a2c48420939b48cbbde0337716f0b0fca30": "response-clips/response-086.mp3",
    "294c367588e8ddb88fe25f61d950706ff50be137e6e60fcb7d8938e09a6d1a07": "response-clips/response-087.mp3",
    "95f96daf7f38481fbe6911130fe981d48368badecf041342f12964fbcfa22842": "response-clips/response-088.mp3",
    "4c704a1f769466d946afaff385059bb6d0372f7ca8d1643d19fa46f016c2e60e": "response-clips/response-089.mp3",
    "43cf53cdbb87658f3ed4d5f2bcce1a8dc7adb4cb3024e2e9b30d99e800dbda88": "response-clips/response-090.mp3",
    "6c10d2ba0e828e641ba088333cd00872ed55527f173261030ab459e2e17960e6": "response-clips/response-091.mp3",
    "0df4c4de753e7d909d26bb5135a2ffdc3fbed2fc9ba829df4b08ee48c2694e23": "response-clips/response-092.mp3",
    "65bf1d88bf7b251c4573995a31e2d92fabc053568ed74fd766314451d115db8a": "response-clips/response-093.mp3",
    "2f4b7c897dd741055e1742b6cfdc14a50459f8424c3f0debcef3f3ad8f212ab8": "response-clips/response-094.mp3",
    "7a655a5330cab9ea6f495a1b77d2698bc0d2c20aa1dafba5e0c1c2bdf9a32c01": "response-clips/response-095.mp3",
    "b4bd9fb3f8e2d71b69015c075f7354fd628dc15afe39116370931ea48aff0ef8": "response-clips/response-096.mp3",
    "d2a5b45893657fbb2062b33dad1e7249b68edc3e57277bdce74b15b7227c4fd5": "response-clips/response-097.mp3",
    "19e72c00884b7cbcbaf1e59d210931663c9d43e6747b18d85cf32ae1e24f9b90": "response-clips/response-098.mp3",
    "8d49fa412d576c13ba36ecfb3ad6bea8a40e910c29eb8502933b8e74449c46c2": "response-clips/response-099.mp3",
    "81d9d12936453e900e5de26ee28fe3a1f2d730e12fc32397bd6689a1d70bbcef": "response-clips/response-100.mp3",
    "e722ee83296a0aff850a1c7bd1ad39d08820a196007c695ecb5c652c6ac0fd82": "response-clips/response-101.mp3",
    "9e350e3d14c98b1fa21caf0ce93210640c5d36253dbace34f47cd5edb9341ad5": "response-clips/response-102.mp3",
    "66858bf19ffb75a02bf826acfd510804c1efb026a7d3292ea1c29784209f761b": "response-clips/response-103.mp3",
    "c7c937d3bba7227be6b1ffec5f95db8819b6f1e33e1284f84abfdf17eff6daf8": "response-clips/response-104.mp3",
    "eeb97b3d359199c233d8763cda09940c500e86875558e4151f8ebd112f6178be": "response-clips/response-105.mp3",
    "b503b88dff663d5a7fa2781157c37da2e5a364c89cf0fe8209579953e6378dad": "response-clips/response-106.mp3",
    "8095965386be1d8ee9e027d022fea685bb341b2920ee54228a5de33ca79ed64f": "response-clips/response-107.mp3",
    "8296cff2314dc96a73657f913020932818f9faa35d74d2c6f3e0ec47b3f4bba6": "response-clips/response-108.mp3",
    "b2309bc57021b08a3e57bddcd1939f0f73e105eea131634931640332482425ee": "response-clips/response-109.mp3",
    "5ac0843167a915f05479cba7ef58f8bd6c87792e7ff150f5802ba9edd404cca1": "response-clips/response-110.mp3",
    "31f313983d32431473499ab47f5c4e195efc8725b6ce7aa990b5a27445782e0e": "response-clips/response-111.mp3",
    "a61dd1dc324cb864406188939eda3441079ee6c8cf6b942a7e1e52bca7f03477": "response-clips/response-112.mp3",
    "7ea1156dc54baa71b9d89b7b507cb7de8bafd1dee2507ac619849f013ecf926d": "response-clips/response-113.mp3",
    "bc10e2f03d382d02c5d6ceaed13cd0c7966ec2bd074280f6551332be71b02414": "response-clips/response-114.mp3",
    "0a1d5349685c1a2819c36991a7a903148c37ab833b6546012ec14c4d9116bae4": "response-clips/response-115.mp3",
    "691461a0174ce5664e9c501aab3567c74e2586cfff4d81552d48304d525739ff": "response-clips/response-116.mp3",
    "ed2d6e344bfc0ff4d9e008428224eae89e293d3dc2d615149dd816df0ab65022": "response-clips/response-117.mp3",
    "24e7a72a5cdb5eccb1d496603ee5100bc4d0121473ac0fb064a1079512f101d8": "response-clips/response-118.mp3",
    "cdfaed3a052f19e2ce08dcae5960e546aa065664b3b7771b7ea3be9cdaaf43ec": "response-clips/response-119.mp3",
    "dc1633d7c6e11cc59097b3e07e4337fd2f8e7f84efdc6fdea478f9b807c8667a": "response-clips/response-120.mp3",
    "481c5691ce960cb040832160eccf08ca61a7fbaf8862deb8e5055cbdefaeb432": "response-clips/response-121.mp3",
    "537caf2051e0f1a458063c9e30c5a1df042532446f26ce82dcd13fdd696d3c59": "response-clips/response-122.mp3",
    "1fc8b4304a990f2b860d6ba86464bda83dbb2f4effad278aba8750460647cee3": "response-clips/response-123.mp3",
    "efb8250b012424d48d101948d24294b504a6327a762166edf473dafa3799a4ed": "response-clips/response-131.mp3",
    "229d9f10c9223e6545621f12a087c6eea630bf3fd4b6e61a0f6426fe5e9cac15": "response-clips/response-132.mp3",
    "722d9b3fbb63141a89ea937b520781140552120bd7e28b423225b5b9ec1b2c46": "response-clips/response-133.mp3",
    "5d497fb7ed762183ce8b6ac721a518f315c7c55d2336ee6053721eaf0ef8d55f": "response-clips/response-134.mp3",
    "463f847644d0187bc94af68dad20d33be8f1f5052706442a908045c25522c304": "response-clips/response-135.mp3",
    "07cf837764978d4678b8b5c6634fbb68d85f48e941dcfe2e393957605a485477": "response-clips/response-136.mp3",
    "2f9f48c86cd7544f41a736272e112cc7ca647a26221043ff5129fdb017fe45e8": "response-clips/response-137.mp3",
    "1967d48d1bf7b5d76f203c7ff9b9742d087ff8ee220485f890c8da516fe5d1ae": "response-clips/response-138.mp3",
    "4273e143ca24393996da31ebb187fef9dcc5a8288bd086c0ca18f57ab7d80682": "response-clips/response-139.mp3",
    "d9974f635aa43972abae375ea95317ce406ba4e32096247f78439ce701b2e6de": "response-clips/response-140.mp3",
    "7a41ab5e7b46172732472a028dfd8e89943861fa682d7ba90c1d54f95b9ea0cf": "response-clips/response-141.mp3",
    "276b51a201fcbedd344a233b4b684fe3d6f9312762d7762c14466d5e148a9c63": "response-clips/response-142.mp3",
    "1c54451c9e0c5864b4c9c791fcac04e60dd57e3514ecb812f10f8268fbcf291c": "response-clips/response-143.mp3",
    "e8bbe9b78134a37a62c1d7214c381b817c6debb2955c0992ccffa08962002902": "response-clips/response-144.mp3"
});
    // Sound Library groups use the same playback controller without changing evidence categories.
    const responseGroupIds = ["default", "orphan", "mcgavin", "hans", "skia-default", "skia-orphan", "skia-mcgavin", "skia-hans", "banshee-sample"];
    const extraSounds = {
    "heartbeat": [
        {
            "id": "sound-01",
            "label": "Fast heartbeat",
            "path": "sound-clips/sound-01.mp3"
        },
        {
            "id": "sound-02",
            "label": "Very fast heartbeat",
            "path": "sound-clips/sound-02.mp3"
        }
    ],
    "event-cues": [
        {
            "id": "sound-03",
            "label": "Piano scare",
            "path": "sound-clips/sound-03.mp3"
        },
        {
            "id": "sound-04",
            "label": "Acoustic guitar strum",
            "path": "sound-clips/sound-04.mp3"
        },
        {
            "id": "sound-05",
            "label": "Door banging",
            "path": "sound-clips/sound-05.mp3"
        },
        {
            "id": "sound-06",
            "label": "Distorted horror impact",
            "path": "sound-clips/sound-06.mp3"
        },
        {
            "id": "sound-07",
            "label": "Glass knock",
            "path": "sound-clips/sound-07.mp3"
        },
        {
            "id": "sound-08",
            "label": "Glass tap",
            "path": "sound-clips/sound-08.mp3"
        },
        {
            "id": "sound-09",
            "label": "Fast heartbeat loop",
            "path": "sound-clips/sound-09.mp3"
        },
        {
            "id": "sound-10",
            "label": "Nail scratch",
            "path": "sound-clips/sound-10.mp3"
        },
        {
            "id": "sound-11",
            "label": "Light bulb burst",
            "path": "sound-clips/sound-11.mp3"
        },
        {
            "id": "sound-12",
            "label": "Cabinets opening",
            "path": "sound-clips/sound-12.mp3"
        },
        {
            "id": "sound-13",
            "label": "Crows",
            "path": "sound-clips/sound-13.mp3"
        },
        {
            "id": "sound-14",
            "label": "Crumbling sound",
            "path": "sound-clips/sound-14.mp3"
        },
        {
            "id": "sound-15",
            "label": "Cinematic scare",
            "path": "sound-clips/sound-15.mp3"
        },
        {
            "id": "sound-16",
            "label": "Piano jumpscare",
            "path": "sound-clips/sound-16.mp3"
        },
        {
            "id": "sound-17",
            "label": "Table flipping",
            "path": "sound-clips/sound-17.mp3"
        },
        {
            "id": "sound-18",
            "label": "Muffled screaming",
            "path": "sound-clips/sound-18.mp3"
        },
        {
            "id": "sound-19",
            "label": "Morgue doors opening",
            "path": "sound-clips/sound-19.mp3"
        },
        {
            "id": "sound-20",
            "label": "Stinger 1",
            "path": "sound-clips/sound-20.mp3"
        },
        {
            "id": "sound-21",
            "label": "Stinger 2",
            "path": "sound-clips/sound-21.mp3"
        }
    ],
    "spirit-noise": [
        {
            "id": "sound-22",
            "label": "Spirit Box background noise",
            "path": "sound-clips/sound-22.mp3"
        }
    ]
};
    const equipmentSounds = [
    {
        "id": "equipment-sound-01",
        "label": "Camcorder switch",
        "path": "sound-clips/equipment-sound-01.mp3"
    },
    {
        "id": "equipment-sound-02",
        "label": "Camera shutter",
        "path": "sound-clips/equipment-sound-02.mp3"
    },
    {
        "id": "equipment-sound-03",
        "label": "Crystal pouch burn",
        "path": "sound-clips/equipment-sound-03.mp3"
    },
    {
        "id": "equipment-sound-04",
        "label": "Artifact locator normal signal",
        "path": "sound-clips/equipment-sound-04.mp3"
    },
    {
        "id": "equipment-sound-05",
        "label": "Artifact locator pulse",
        "path": "sound-clips/equipment-sound-05.mp3"
    },
    {
        "id": "equipment-sound-06",
        "label": "Artifact locator switch off",
        "path": "sound-clips/equipment-sound-06.mp3"
    },
    {
        "id": "equipment-sound-07",
        "label": "Artifact locator switch on",
        "path": "sound-clips/equipment-sound-07.mp3"
    },
    {
        "id": "equipment-sound-08",
        "label": "FLX-POD alarm",
        "path": "sound-clips/equipment-sound-08.mp3"
    },
    {
        "id": "equipment-sound-09",
        "label": "FLX-POD inner signal",
        "path": "sound-clips/equipment-sound-09.mp3"
    },
    {
        "id": "equipment-sound-10",
        "label": "FLX-POD middle signal",
        "path": "sound-clips/equipment-sound-10.mp3"
    },
    {
        "id": "equipment-sound-11",
        "label": "FLX-POD outer signal",
        "path": "sound-clips/equipment-sound-11.mp3"
    },
    {
        "id": "equipment-sound-12",
        "label": "Geiger Counter sound 1",
        "path": "sound-clips/equipment-sound-12.mp3"
    },
    {
        "id": "equipment-sound-13",
        "label": "Geiger Counter sound 2",
        "path": "sound-clips/equipment-sound-13.mp3"
    },
    {
        "id": "equipment-sound-14",
        "label": "Geiger Counter sound 3",
        "path": "sound-clips/equipment-sound-14.mp3"
    },
    {
        "id": "equipment-sound-15",
        "label": "Geiger Counter sound 4",
        "path": "sound-clips/equipment-sound-15.mp3"
    },
    {
        "id": "equipment-sound-16",
        "label": "Geiger Counter sound 5",
        "path": "sound-clips/equipment-sound-16.mp3"
    },
    {
        "id": "equipment-sound-17",
        "label": "Holy Water spray",
        "path": "sound-clips/equipment-sound-17.mp3"
    },
    {
        "id": "equipment-sound-18",
        "label": "Lighter close",
        "path": "sound-clips/equipment-sound-18.mp3"
    },
    {
        "id": "equipment-sound-19",
        "label": "Lighter ignite",
        "path": "sound-clips/equipment-sound-19.mp3"
    },
    {
        "id": "equipment-sound-20",
        "label": "Lighter open",
        "path": "sound-clips/equipment-sound-20.mp3"
    },
    {
        "id": "equipment-sound-21",
        "label": "Ritual table deposit 1",
        "path": "sound-clips/equipment-sound-21.mp3"
    },
    {
        "id": "equipment-sound-22",
        "label": "Ritual table deposit 2",
        "path": "sound-clips/equipment-sound-22.mp3"
    },
    {
        "id": "equipment-sound-23",
        "label": "Ritual table deposit 3",
        "path": "sound-clips/equipment-sound-23.mp3"
    },
    {
        "id": "equipment-sound-24",
        "label": "Ritual table ignition",
        "path": "sound-clips/equipment-sound-24.mp3"
    },
    {
        "id": "equipment-sound-25",
        "label": "Sensor trigger",
        "path": "sound-clips/equipment-sound-25.mp3"
    },
    {
        "id": "equipment-sound-26",
        "label": "Glowstick crack",
        "path": "sound-clips/equipment-sound-26.mp3"
    },
    {
        "id": "equipment-sound-27",
        "label": "Glowstick shake",
        "path": "sound-clips/equipment-sound-27.mp3"
    },
    {
        "id": "equipment-sound-28",
        "label": "Flashlight switch off",
        "path": "sound-clips/equipment-sound-28.mp3"
    },
    {
        "id": "equipment-sound-29",
        "label": "Medication bottle opening",
        "path": "sound-clips/equipment-sound-29.mp3"
    },
    {
        "id": "equipment-sound-30",
        "label": "Medication bottle pills",
        "path": "sound-clips/equipment-sound-30.mp3"
    },
    {
        "id": "equipment-sound-31",
        "label": "Phone notification",
        "path": "sound-clips/equipment-sound-31.mp3"
    },
    {
        "id": "equipment-sound-32",
        "label": "EMF tone 1 (recreated)",
        "path": "sound-clips/equipment-sound-32.mp3"
    },
    {
        "id": "equipment-sound-33",
        "label": "EMF tone 2 (recreated)",
        "path": "sound-clips/equipment-sound-33.mp3"
    },
    {
        "id": "equipment-sound-34",
        "label": "EMF tone 3 (recreated)",
        "path": "sound-clips/equipment-sound-34.mp3"
    },
    {
        "id": "equipment-sound-35",
        "label": "EMF tone 4 (recreated)",
        "path": "sound-clips/equipment-sound-35.mp3"
    },
    {
        "id": "equipment-sound-36",
        "label": "EMF tone 5 (recreated)",
        "path": "sound-clips/equipment-sound-36.mp3"
    }
];
    const equipmentSoundGroups = [
    {
        "label": "Camcorder",
        "ids": [
            "equipment-sound-01"
        ]
    },
    {
        "label": "Camera shutter",
        "ids": [
            "equipment-sound-02"
        ]
    },
    {
        "label": "Crystal pouch",
        "ids": [
            "equipment-sound-03"
        ]
    },
    {
        "label": "Artifact locator",
        "ids": [
            "equipment-sound-04",
            "equipment-sound-05",
            "equipment-sound-06",
            "equipment-sound-07"
        ]
    },
    {
        "label": "FLX-POD",
        "ids": [
            "equipment-sound-08",
            "equipment-sound-09",
            "equipment-sound-10",
            "equipment-sound-11"
        ]
    },
    {
        "label": "Geiger Counter",
        "ids": [
            "equipment-sound-12",
            "equipment-sound-13",
            "equipment-sound-14",
            "equipment-sound-15",
            "equipment-sound-16"
        ]
    },
    {
        "label": "Holy Water",
        "ids": [
            "equipment-sound-17"
        ]
    },
    {
        "label": "Lighter",
        "ids": [
            "equipment-sound-18",
            "equipment-sound-19",
            "equipment-sound-20"
        ]
    },
    {
        "label": "Ritual table",
        "ids": [
            "equipment-sound-21",
            "equipment-sound-22",
            "equipment-sound-23",
            "equipment-sound-24"
        ]
    },
    {
        "label": "Sensor",
        "ids": [
            "equipment-sound-25"
        ]
    },
    {
        "label": "UV Glowstick",
        "ids": [
            "equipment-sound-26",
            "equipment-sound-27"
        ]
    },
    {
        "label": "Flashlight",
        "ids": [
            "equipment-sound-28"
        ]
    },
    {
        "label": "Anxiety medication",
        "ids": [
            "equipment-sound-29",
            "equipment-sound-30"
        ]
    },
    {
        "label": "Phone",
        "ids": [
            "equipment-sound-31"
        ]
    },
    {
        "label": "KII EMF",
        "ids": [
            "equipment-sound-32",
            "equipment-sound-33",
            "equipment-sound-34",
            "equipment-sound-35",
            "equipment-sound-36"
        ]
    }
];
    const footstepSounds = [
    {
        "label": "Carpet",
        "clips": [
            {
                "id": "footstep-carpet-1",
                "label": "Carpet footstep 1",
                "path": "../paranormal-tracker/footstep-clips/carpet-step.mp3"
            },
            {
                "id": "footstep-carpet-2",
                "label": "Carpet footstep 2",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-01.mp3"
            },
            {
                "id": "footstep-carpet-3",
                "label": "Carpet footstep 3",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-02.mp3"
            },
            {
                "id": "footstep-carpet-4",
                "label": "Carpet footstep 4",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-03.mp3"
            },
            {
                "id": "footstep-carpet-5",
                "label": "Carpet footstep 5",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-04.mp3"
            },
            {
                "id": "footstep-carpet-6",
                "label": "Carpet footstep 6",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-05.mp3"
            },
            {
                "id": "footstep-carpet-7",
                "label": "Carpet footstep 7",
                "path": "../paranormal-tracker/footstep-clips/carpet-variation-06.mp3"
            }
        ]
    },
    {
        "label": "Concrete",
        "clips": [
            {
                "id": "footstep-concrete-1",
                "label": "Concrete footstep 1",
                "path": "../paranormal-tracker/footstep-clips/concrete-step.mp3"
            },
            {
                "id": "footstep-concrete-2",
                "label": "Concrete footstep 2",
                "path": "../paranormal-tracker/footstep-clips/concrete-variation-07.mp3"
            },
            {
                "id": "footstep-concrete-3",
                "label": "Concrete footstep 3",
                "path": "../paranormal-tracker/footstep-clips/concrete-variation-08.mp3"
            },
            {
                "id": "footstep-concrete-4",
                "label": "Concrete footstep 4",
                "path": "../paranormal-tracker/footstep-clips/concrete-variation-09.mp3"
            },
            {
                "id": "footstep-concrete-5",
                "label": "Concrete footstep 5",
                "path": "../paranormal-tracker/footstep-clips/concrete-variation-10.mp3"
            }
        ]
    },
    {
        "label": "Grass",
        "clips": [
            {
                "id": "footstep-grass-1",
                "label": "Grass footstep 1",
                "path": "../paranormal-tracker/footstep-clips/grass-step.mp3"
            },
            {
                "id": "footstep-grass-2",
                "label": "Grass footstep 2",
                "path": "../paranormal-tracker/footstep-clips/grass-variation-11.mp3"
            },
            {
                "id": "footstep-grass-3",
                "label": "Grass footstep 3",
                "path": "../paranormal-tracker/footstep-clips/grass-variation-12.mp3"
            },
            {
                "id": "footstep-grass-4",
                "label": "Grass footstep 4",
                "path": "../paranormal-tracker/footstep-clips/grass-variation-13.mp3"
            },
            {
                "id": "footstep-grass-5",
                "label": "Grass footstep 5",
                "path": "../paranormal-tracker/footstep-clips/grass-variation-14.mp3"
            },
            {
                "id": "footstep-grass-6",
                "label": "Grass footstep 6",
                "path": "../paranormal-tracker/footstep-clips/grass-variation-15.mp3"
            }
        ]
    },
    {
        "label": "Gravel",
        "clips": [
            {
                "id": "footstep-gravel-1",
                "label": "Gravel footstep 1",
                "path": "../paranormal-tracker/footstep-clips/gravel-step.mp3"
            },
            {
                "id": "footstep-gravel-2",
                "label": "Gravel footstep 2",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-27.mp3"
            },
            {
                "id": "footstep-gravel-3",
                "label": "Gravel footstep 3",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-28.mp3"
            },
            {
                "id": "footstep-gravel-4",
                "label": "Gravel footstep 4",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-29.mp3"
            },
            {
                "id": "footstep-gravel-5",
                "label": "Gravel footstep 5",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-30.mp3"
            },
            {
                "id": "footstep-gravel-6",
                "label": "Gravel footstep 6",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-31.mp3"
            },
            {
                "id": "footstep-gravel-7",
                "label": "Gravel footstep 7",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-32.mp3"
            },
            {
                "id": "footstep-gravel-8",
                "label": "Gravel footstep 8",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-33.mp3"
            },
            {
                "id": "footstep-gravel-9",
                "label": "Gravel footstep 9",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-34.mp3"
            },
            {
                "id": "footstep-gravel-10",
                "label": "Gravel footstep 10",
                "path": "../paranormal-tracker/footstep-clips/gravel-variation-35.mp3"
            }
        ]
    },
    {
        "label": "Metal",
        "clips": [
            {
                "id": "footstep-metal-1",
                "label": "Metal footstep 1",
                "path": "../paranormal-tracker/footstep-clips/metal-step.mp3"
            },
            {
                "id": "footstep-metal-2",
                "label": "Metal footstep 2",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-16.mp3"
            },
            {
                "id": "footstep-metal-3",
                "label": "Metal footstep 3",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-17.mp3"
            },
            {
                "id": "footstep-metal-4",
                "label": "Metal footstep 4",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-18.mp3"
            },
            {
                "id": "footstep-metal-5",
                "label": "Metal footstep 5",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-19.mp3"
            },
            {
                "id": "footstep-metal-6",
                "label": "Metal footstep 6",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-20.mp3"
            },
            {
                "id": "footstep-metal-7",
                "label": "Metal footstep 7",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-21.mp3"
            },
            {
                "id": "footstep-metal-8",
                "label": "Metal footstep 8",
                "path": "../paranormal-tracker/footstep-clips/metal-variation-22.mp3"
            }
        ]
    },
    {
        "label": "Wood",
        "clips": [
            {
                "id": "footstep-wood-1",
                "label": "Wood footstep 1",
                "path": "../paranormal-tracker/footstep-clips/wood-step.mp3"
            },
            {
                "id": "footstep-wood-2",
                "label": "Wood footstep 2",
                "path": "../paranormal-tracker/footstep-clips/wood-variation-23.mp3"
            },
            {
                "id": "footstep-wood-3",
                "label": "Wood footstep 3",
                "path": "../paranormal-tracker/footstep-clips/wood-variation-24.mp3"
            },
            {
                "id": "footstep-wood-4",
                "label": "Wood footstep 4",
                "path": "../paranormal-tracker/footstep-clips/wood-variation-25.mp3"
            },
            {
                "id": "footstep-wood-5",
                "label": "Wood footstep 5",
                "path": "../paranormal-tracker/footstep-clips/wood-variation-26.mp3"
            }
        ]
    }
];
    // Ordinary level grouping follows the native pools and the approved word-count rule.
    const ordinaryLevel = new Map(levels.flatMap((group, i) => group.ids.map(id => [id, i + 1])));
    // Special recordings have a filename-based content category only, not a runtime level.
    const specialContent = new Map([
    [
        "af20e72c7ac200464f487c1550e5d751485e227abbbb4a9964eb37b29b72b699",
        2
    ],
    [
        "adeacf6ef3a2f428b8216a6d1392b48d8b99d9546cfd1b44b2154fca7b6770d6",
        3
    ],
    [
        "4bfaf4b2af8dbcec5d839d0255cafe36560ddda4e39c6d7764d358f11cf32843",
        3
    ],
    [
        "8e553991f584487bea1bdad8b6e4b0a9941d5ea97f022f9969ea332e71f6a5e8",
        3
    ],
    [
        "f99e84e0b71243fde9a2ff61fde0e04fa768dd2b32eb04bc77f44d8d6235e9b8",
        3
    ],
    [
        "5770b8cf97b9e574a50d5049f755e738046bb54bfd9bd582dfcc7d992278b30f",
        3
    ],
    [
        "efae307c5cd2c5e565128ab123f2c0d5023c84d191c778f112c99d10cc4bcb1d",
        2
    ],
    [
        "efb8250b012424d48d101948d24294b504a6327a762166edf473dafa3799a4ed",
        3
    ],
    [
        "229d9f10c9223e6545621f12a087c6eea630bf3fd4b6e61a0f6426fe5e9cac15",
        3
    ],
    [
        "722d9b3fbb63141a89ea937b520781140552120bd7e28b423225b5b9ec1b2c46",
        3
    ],
    [
        "5d497fb7ed762183ce8b6ac721a518f315c7c55d2336ee6053721eaf0ef8d55f",
        3
    ],
    [
        "463f847644d0187bc94af68dad20d33be8f1f5052706442a908045c25522c304",
        3
    ],
    [
        "07cf837764978d4678b8b5c6634fbb68d85f48e941dcfe2e393957605a485477",
        3
    ],
    [
        "2f9f48c86cd7544f41a736272e112cc7ca647a26221043ff5129fdb017fe45e8",
        3
    ],
    [
        "1967d48d1bf7b5d76f203c7ff9b9742d087ff8ee220485f890c8da516fe5d1ae",
        3
    ],
    [
        "4273e143ca24393996da31ebb187fef9dcc5a8288bd086c0ca18f57ab7d80682",
        3
    ],
    [
        "d9974f635aa43972abae375ea95317ce406ba4e32096247f78439ce701b2e6de",
        3
    ],
    [
        "7a41ab5e7b46172732472a028dfd8e89943861fa682d7ba90c1d54f95b9ea0cf",
        3
    ],
    [
        "276b51a201fcbedd344a233b4b684fe3d6f9312762d7762c14466d5e148a9c63",
        3
    ],
    [
        "1c54451c9e0c5864b4c9c791fcac04e60dd57e3514ecb812f10f8268fbcf291c",
        3
    ],
    [
        "e8bbe9b78134a37a62c1d7214c381b817c6debb2955c0992ccffa08962002902",
        3
    ],
    [
        "79e376fb34a8e431e05b4c1d756ad23064660d440946482736b5369f047400f5",
        1
    ],
    [
        "d208fbff960a89a1c0787a9d12968b09de7533209c01d90ff049439a7df66472",
        1
    ]
]);
    function classification(id) {
        if (ordinaryLevel.has(id)) return {level: ordinaryLevel.get(id), special: false};
        if (specialContent.has(id)) return {level: specialContent.get(id), special: true};
        return null;
    }
    function displayLabel(id) {
        const item = clipRecord(id), category = classification(id);
        if (!category) return item.label;
        if (!category.special) return `${item.label} · Level ${category.level}`;
        return `${item.label} · Special response`;
    }
    const soundChoices = Object.create(null);
    responseGroupIds.forEach((id, i) => { soundChoices[id] = [groups[i]]; });
    for (const [id, clips] of Object.entries(extraSounds)) soundChoices[id] = [{label: id === "heartbeat" ? "Heartbeats" : id === "event-cues" ? "Environmental sounds" : "Spirit Box background", ids: clips.map(c => c.id)}];
    soundChoices.footsteps = footstepSounds.map(g => ({label: g.label, ids: g.clips.map(c => c.id)}));
    soundChoices["equipment-cues"] = equipmentSoundGroups;
    const supplemental = new Map([...equipmentSounds, ...Object.values(extraSounds).flat(), ...footstepSounds.flatMap(g => g.clips)].map(c => [c.id, c]));
    const clipRecord = id => byId.get(id) || supplemental.get(id);
    const clipPath = id => bundled[id] || supplemental.get(id)?.path;
    let playbackVolume = 0.7;
    let notifyStopped = null;
    const base = document.currentScript?.src;
    const loaded = new Map();
    const available = id => Boolean(clipPath(id)) || loaded.has(id);
    let audio = null, url = null, generation = 0;
    function stop() {
        generation++;
        if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); audio = null; }
        if (url) { URL.revokeObjectURL(url); url = null; }
        notifyStopped?.();
    }
    async function identify(file) {
        if (!file || !/\.(wav|mp3)$/i.test(file.name) || file.size > 16 * 1024 * 1024 || !globalThis.crypto?.subtle) return null;
        const bytes = await file.arrayBuffer();
        const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), n => n.toString(16).padStart(2,"0")).join("");
        return byId.has(hash) ? hash : Object.hasOwn(mp3Aliases, hash) ? mp3Aliases[hash] : null;
    }
    function mount(root, mode = "responses", soundId = "", initialGroup = "", lockGroup = false) {
        if (!root) return;
        stop();
        root.replaceChildren();
        const uniqueGroups = [
            [4, "Skia — standard appearance"],
            [5, "Skia — St. Joseph’s Orphanage / Henry"],
            [6, "Skia — McGavin House"],
            [7, "Skia — Black Meadow Farms / Hans appearance"],
            [8, "Banshee — screams"],
            [1, "Orphanage — ordinary appearance responses"],
            [2, "McGavin House — ordinary appearance responses"],
            [3, "Black Meadow Farms — ordinary appearance responses"]
        ].map(([index, label]) => ({label, ids: groups[index].ids}));
        const allResponses = {label: "All ghost responses", ids: records.map(r => r.id)};
        const affixerGroups = [...levels, allResponses, {label: "Standard responses", ids: groups[0].ids}, ...uniqueGroups.slice(5), ...uniqueGroups.slice(0, 5)];
        let choices = mode === "affixer" ? affixerGroups : mode === "unique" ? uniqueGroups : mode === "levels" ? levels : mode === "sounds" ? soundChoices[soundId] : [...groups, {label: "All responses", ids: records.map(r => r.id)}, ...levels];
        if (lockGroup && initialGroup) choices = choices?.filter(g => g.label === initialGroup);
        const add = (tag, text, parent = root) => { const el = document.createElement(tag); if (text) el.textContent = text; parent.appendChild(el); return el; };
        if (!choices?.length) { add("p", "Playback is not available for this group."); return; }
        if (!lockGroup && mode !== "unique") add("h3", (mode === "levels" || mode === "affixer") ? "Audio examples" : mode === "sounds" ? "Listen and compare" : "Ghost responses");
        if (!lockGroup && mode !== "unique") add("p", mode === "affixer" ? "All bundled ghost responses are available. Level 1: nonverbal or unclear sounds. Level 2: one word. Level 3: multiple words. Special responses are listed separately and are not assigned ordinary evidence levels. Record the highest ordinary evidence level actually observed during the contract." : mode === "levels" ? "Level 1: nonverbal or unclear sounds. Level 2: one word. Level 3: multiple words. These are ordinary response examples; use what you actually hear during the contract." : mode === "sounds" ? "Listen to individual examples. A sound alone does not confirm a hunt, event or ghost type." : "Browse by response pool or level. Ordinary levels use the sound, one-word and multi-word rule. Special responses stay separate; wording is approximate.");
        let input = null;
        if (mode !== "sounds" && mode !== "unique") {
            const local = add("details", ""); add("summary", "Use a local audio copy (optional)", local);
            const label = add("label", "Choose recordings", local);
            input = add("input", "", label); input.type = "file"; input.accept = ".wav,.mp3,audio/wav,audio/mpeg"; input.multiple = true;
        }
        const groupLabel = add("label", mode === "sounds" ? "Sound category" : "Response category");
        if (lockGroup) { groupLabel.hidden = true; groupLabel.setAttribute("aria-hidden", "true"); }
        const select = add("select", "", groupLabel);
        choices.forEach((g, i) => { const o = add("option", g.label, select); o.value = String(i); });
        select.value = String(Math.max(0, choices.findIndex(g => g.label === initialGroup)));
        const searchLabel = add("label", "Find a recording");
        if (lockGroup) { searchLabel.hidden = true; searchLabel.setAttribute("aria-hidden", "true"); }
        const search = add("input", "", searchLabel); search.type = "search"; search.maxLength = 200; search.placeholder = "Search recordings";
        const volumeLabel = add("label", "Volume");
        const volume = add("input", "", volumeLabel); volume.type = "range"; volume.min = "0"; volume.max = "100"; volume.step = "5"; volume.value = String(Math.round(playbackVolume * 100));
        volume.addEventListener("input", () => { playbackVolume = Math.max(0, Math.min(1, Number(volume.value) / 100)); if (audio) audio.volume = playbackVolume; });
        const stopButton = add("button", "Stop playback"); stopButton.type = "button"; stopButton.addEventListener("click", stop);
        const status = add("p", ""); status.setAttribute("role", "status");
        const list = add("div", ""); list.className = "response-clip-list";
        let selected = null;
        notifyStopped = () => { if (selected) selected.setAttribute("aria-pressed", "false"); selected = null; status.textContent = "Playback stopped."; };
        function refresh() {
            list.replaceChildren();
            const group = choices[Number(select.value)] || choices[0];
            const query = String(search.value || "").trim().toLowerCase();
            const matching = group.ids.filter(id => displayLabel(id).toLowerCase().includes(query));
            matching.forEach(id => {
                const item = clipRecord(id); const button = add("button", `${available(id) ? "▶ " : ""}${displayLabel(id)}`, list);
                button.type = "button"; button.disabled = !available(id); button.setAttribute("aria-pressed", "false");
                button.addEventListener("click", async () => {
                    stop(); const token = generation; selected = button; button.setAttribute("aria-pressed", "true"); status.textContent = `Loading ${item.label}`;
                    try {
                        let clip = loaded.get(id);
                        const path = clipPath(id);
                        const local = base && new URL(base).protocol === "file:";
                        if (!clip && path && !local) {
                            const response = await fetch(new URL(path, base));
                            if (!response.ok) throw Error("Recording unavailable");
                            clip = await response.blob();
                        }
                        if (token !== generation) return;
                        if (clip) url = URL.createObjectURL(clip);
                        else if (!local || !path) throw Error("Recording unavailable");
                        audio = new Audio(url || new URL(path, base).href); audio.volume = playbackVolume;
                        audio.addEventListener("ended", () => { if (token === generation) { stop(); status.textContent = "Playback finished."; } }, { once: true });
                        await audio.play(); if (token === generation) status.textContent = `Playing ${item.label}`;
                    } catch { if (token === generation) { stop(); status.textContent = "Could not play this recording."; } }
                });
            });
            status.textContent = matching.length ? `${matching.length} of ${group.ids.length} recordings shown.` : "No matching recordings.";
        }
        select.addEventListener("change", () => { stop(); refresh(); });
        search.addEventListener("input", () => { stop(); refresh(); });
        input?.addEventListener("change", async () => {
            stop(); let ignored = 0; const files = Array.from(input.files || []); input.disabled = true;
            try {
                for (const file of files) { try { const id = await identify(file); if (id) loaded.set(id, file); else ignored++; } catch { ignored++; } }
            } finally { input.disabled = false; input.value = ""; if (root.isConnected) { stop(); refresh(); if (ignored) status.textContent += ` ${ignored} unmatched or unreadable files skipped.`; } }
        });
        refresh();
    }
    if (typeof document.addEventListener === "function") document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    if (typeof window.addEventListener === "function") window.addEventListener("pagehide", stop);
    window.veilwatchResponseAudio = Object.freeze({ mount, stop, identify, hasSoundGroup: id => Object.hasOwn(soundChoices, id), bundled, classification, records: Object.freeze(records.map(Object.freeze)), groups: Object.freeze(groups), levels: Object.freeze(levels) });
})();
