# Verified LNG exclusions

The marine monitor covers liquid-fuel imports, not LNG. AIS tanker codes do not
distinguish LNG carriers from oil tankers. Use the IMO number, not a name guess,
when adding a verified LNG exclusion to `data/vessel-overrides.json`.

* CESI Lianyungang (9672818), Gladstone (9672820), Qingdao (9672832),
  Beihai (9672844), and Tianjin (9694749): [China Classification Society's
  LNG register](https://www.ccs.org.cn/ccswz/internationalShipsList?columnid=201900002000000123&currentPage=2&shipType=lng)
  and [Mitsui O.S.K. Lines](https://www.mol.co.jp/en/pr/2018/18035.html).
* Arctic Aurora (9645970): [Dynagas fleet schedule](https://www.sec.gov/Archives/edgar/data/1578453/000110465924052555/dlng-20231231xex4d7.htm).

The 3 December 2026 correction removed those IMOs from the last collected roster
and ten probable arrival records, then rebuilt monthly arrival totals. For
historical en-route totals, the stored capture timestamps were matched to vessel
rosters in Git history. Both crude and product totals were reproduced before
excluding these ships, preserving capture timestamps and other vessels.
