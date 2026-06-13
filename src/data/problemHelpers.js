export const TIERS = [
  { key: 'E',  label: 'Easy',           sublabel: '',              color: '#448aff', bg: 'rgba(68,138,255,0.12)', page: 'e' },
  { key: 'D',  label: 'Easy',           sublabel: '(Harder Side)', color: '#00e5ff', bg: 'rgba(0,229,255,0.12)', page: 'd' },
  { key: 'C',  label: 'Medium',         sublabel: '(Easier Side)', color: '#00e676', bg: 'rgba(0,230,118,0.12)', page: 'c' },
  { key: 'B',  label: 'Medium',         sublabel: '(Mid Level)',   color: '#c6ff00', bg: 'rgba(198,255,0,0.12)', page: 'b' },
  { key: 'A',  label: 'Medium',         sublabel: '(Harder Side)', color: '#ffc400', bg: 'rgba(255,196,0,0.12)', page: 'a' },
  { key: 'A+', label: 'Hard',           sublabel: '',              color: '#ff9100', bg: 'rgba(255,145,0,0.12)', page: 'aplus' },
  { key: 'S',  label: 'Very Hard',      sublabel: '',              color: '#ff6d00', bg: 'rgba(255,109,0,0.12)', page: 's' },
  { key: 'S+', label: 'Extremely Hard', sublabel: '',              color: '#ff1744', bg: 'rgba(255,23,68,0.12)', page: 'splus' },
];

export const TIER_MAP = Object.fromEntries(TIERS.map(t => [t.key, t]));

export const TIER_PARAM_MAP = { e: 'E', d: 'D', c: 'C', b: 'B', a: 'A', aplus: 'A+', s: 'S', splus: 'S+' };

export function groupProblemsByTier(problems) {
  const grouped = {};
  TIERS.forEach(t => { grouped[t.key] = []; });
  problems.forEach(p => {
    if (grouped[p.tier]) grouped[p.tier].push(p);
  });
  return grouped;
}

export const HELPERS = `
class ListNode {
  constructor(val, next) { this.val = val === undefined ? 0 : val; this.next = next === undefined ? null : next; }
}
class TreeNode {
  constructor(val, left, right) { this.val = val === undefined ? 0 : val; this.left = left === undefined ? null : left; this.right = right === undefined ? null : right; }
}
function arrayToList(arr) {
  var d = new ListNode(0), c = d;
  for (var i = 0; i < arr.length; i++) { c.next = new ListNode(arr[i]); c = c.next; }
  return d.next;
}
function listToArray(h) {
  var a = []; while (h) { a.push(h.val); h = h.next; } return a;
}
function arrayToTree(arr) {
  if (!arr || !arr.length || arr[0] === null) return null;
  var root = new TreeNode(arr[0]), q = [root], i = 1;
  while (i < arr.length) {
    var n = q.shift();
    if (i < arr.length && arr[i] !== null) { n.left = new TreeNode(arr[i]); q.push(n.left); } i++;
    if (i < arr.length && arr[i] !== null) { n.right = new TreeNode(arr[i]); q.push(n.right); } i++;
  }
  return root;
}
function treeToArray(root) {
  if (!root) return [];
  var r = [], q = [root];
  while (q.length) {
    var n = q.shift();
    if (n) { r.push(n.val); q.push(n.left); q.push(n.right); } else { r.push(null); }
  }
  while (r.length && r[r.length - 1] === null) r.pop();
  return r;
}
var _passed = 0, _failed = 0;
function test(name, actual, expected) {
  var a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a === e) { _passed++; console.log("\\u2713 PASS: " + name); }
  else { _failed++; console.log("\\u2717 FAIL: " + name + "\\n  Expected: " + e + "\\n  Got:      " + a); }
}
`;
