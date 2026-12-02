# B06: a noncentral prime-step AP menu with maximal cross-AP reuse

**Status: exact obstruction for label-summed AP roles; not a refutation of a deduplicated-union estimate or of a signed cancellation theorem.** This closes one concrete test requested by the B06 handoff: the AP overlap cannot be ignored, even in the noncentral prime-step sector and even when the menu is fixed before the marked endpoint is exposed.

## 1. Exact endpoint and score

Let \(n\ge 11\), take the fixed integral cubic
\[
P(X)=X^3,
\]
the stride \(q=n\), and the actual ordered endpoints
\[
y=n^2,\qquad x=2n^2.
\]
Then
\[
x-y=n^2=qn,\qquad |x|,|y|\le 2n^2,
\]
and the normalized chord score is exactly
\[
d_0=\frac{P(x)-P(y)}q
=\frac{8n^6-n^6}{n}=7n^5.
\]
This is a genuine nonzero, positive, noncentral score at the required root height. If a root set of cardinality exactly \(n\) is required, take
\[
A=\{1,\ldots,n-2,n^2,2n^2\};
\]
the displayed chord belongs to \(A\). The other endpoint weights may be left as their original values; for the incidence lower bound it is enough to mark this one chord. The unit-weight test \(w_{(x,y)}=1\) is admissible under the stated \(|w_e|\le1\) envelope.

## 2. A large menu of distinct prime-step APs sharing the same actual chord

For every prime
\[
n^3\le \ell\le n^4
\]
define the length-\(n\) progression
\[
\mathcal I_\ell
=d_0+\ell\{0,1,\ldots,n-1\}.
\]
These APs are pairwise distinct, have prime (hence prime-power) step
\[
n^{11/5}<n^3\le\ell\le n^4,
\]
and lie wholly in the positive score region:
\[
7n^5\le v\le 7n^5+n^5=8n^5.
\]
The menu depends only on \(n\), \(P\), and the displayed deterministic score \(7n^5\); it is specified before the marked endpoint role is exposed. Every one of the APs contains the same actual chord score \(d_0\), at index zero.

Writing
\[
J=\#\{\ell\text{ prime}:n^3\le\ell\le n^4\}
=\pi(n^4)-\pi(n^3),
\]
the prime number theorem gives
\[
J\sim \frac{n^4}{4\log n}.
\]
In particular \(J/n^3\to\infty\).

## 3. Consequence for the multiplicity-weighted role

Let
\[
\mu(v)=\#\{\ell:v\in\mathcal I_\ell\}.
\]
Then the actual chord above has
\[
\mu(d_0)=J.
\]
If AP labels are summed as separate role contributions, rather than first deduplicating the union, its original complex endpoint weight \(w_e\) occurs \(J\) times with the *same* phase:
\[
G(d_0)\supset Jw_e.
\]
For the positive majorant
\[
a(v)=\sum_{\ell}\ \sum_{e:\,d(e)=v}
|w_e|\,1_{v\in\mathcal I_\ell},
\]
we have \(a(d_0)\ge J|w_e|\). Hence
\[
E_+(a)=\|a*a\|_2^2
\ge (a*a)(2d_0)^2
\ge a(d_0)^4
\ge J^4|w_e|^4.
\]
With the unit-weight test this is \(J^4\), which exceeds the old \(J^3n^3\) scale by the factor
\[
\frac{J^4}{J^3n^3}=\frac{J}{n^3}
\asymp\frac n{\log n}\longrightarrow\infty.
\]

This is an exact integer obstruction to applying a \(J^3n^3\) estimate to a role that counts the same actual chord once for every AP label. It forces the missing multiplicity factor; it does **not** show that a deduplicated union has this energy. If the role is the union of the APs and each chord is counted only once, then \(\mu\) is replaced by \(1_{\cup\mathcal I_\ell}\), and this example is no counterexample to the union estimate. Likewise, the construction proves a positive-majorant incidence lower bound, not a lower bound after arbitrary cancellation between different endpoint pairs with the same score. The repeated copies of the *same* endpoint retain the same original complex phase; no independent phase cancellation is created by changing the AP label.

The signed role is handled by reflecting the score and every AP, \(v\mapsto-v\); the same multiplicity and lower bound persist.

## 4. The correct overlap statistic and a safe replacement bound

For a fixed actual score support \(\mathcal D\), the exact cross-AP repetition statistic is
\[
\mathfrak O_{\mathcal D}(\mathcal I_1,\ldots,\mathcal I_J)
=\sum_{v\in\mathcal D}\mu(v)^2
=\sum_{\ell,\ell'}
|\mathcal D\cap\mathcal I_\ell\cap\mathcal I_{\ell'}|.
\]
It counts the same realized score once for every ordered pair of AP labels containing it. In the construction above,
\[
\mathfrak O_{\mathcal D}\ge J^2
\]
from the one marked score alone.

For fixed \(P\), \(q\asymp n\), and roots of height \(O(n^2)\), the exact-score divisor-fibre lemma gives
\[
r(v):=\sum_{e:\,d(e)=v}|w_e|\ll_{P,\eta}n^\eta.
\]
For a multiplicity-weighted menu role \(a(v)=\mu(v)r(v)\), with AP length at most \(L\),
\[
\|a\|_1\ll n^\eta JL,\qquad
\|a\|_2^2\ll n^{2\eta}\mathfrak O_{\mathcal D}.
\]
Young's inequality therefore gives the valid overlap-sensitive estimate
\[
\boxed{\quad
E_+(a)\ll_{P,\eta}
n^{4\eta}(JL)^2\,
\mathfrak O_{\mathcal D}(\mathcal I_1,\ldots,\mathcal I_J).
\quad}
\]
This keeps the original endpoint weights through the positive majorant and does not discard signed-role orientation. The old \(J^3L^3\) scale is recovered when the menu is genuinely disjoint on the realized score support, so that \(\mathfrak O_{\mathcal D}\le JL\). It is not valid to insert that disjointness estimate without proving it.

## 5. Scope and next discriminating question

- **Proved here:** the displayed endpoint, score, prime-step menu, exact multiplicity \(J\), and the \(J^4\) positive-energy lower bound for a label-summed role.
- **Not claimed:** failure of the deduplicated-union bound; failure of the original signed main term after endpoint-pair cancellation; or a global B06 closure.
- **Next:** determine whether the *actual mainline menu-generation rule* is a union cover or a label-summed family. If it is label-summed, prove a structural bound on \(\mathfrak O_{\mathcal D}\) from the pre-exposure construction (not from AP labels alone). If it is a union cover, replace the menu by its realized-score union and continue the strict noncentral prime-power saving problem.
