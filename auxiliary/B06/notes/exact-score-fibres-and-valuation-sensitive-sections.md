# B06 continuation — exact score fibres, long windows, and square-root lifts

**Status:** the length-\(n\) endpoint count is proved, but its \(n^{1+o(1)}\) part is already implied by a simpler exact-score fibre lemma. The quadratic-section proof remains useful for the epsilon-free prime-power bound and for progressions longer than \(n\). The valuation-sensitive lift below is a sharper local statement, not yet a sublinear noncentral theorem.

## 1. Exact score fibres: the AP hypothesis is unnecessary at \(n^{1+o(1)}\)

Write
\[
P(T)=AT^3+BT^2+CT+D_0,\qquad A\ne0.
\]
For \(x\ne y\),
\[
P(x)-P(y)=(x-y)\{A(x^2+xy+y^2)+B(x+y)+C\}.
\]

For a fixed nonzero integer \(D\), put \(h=x-y\). Then \(h\mid D\). For each signed divisor \(h\), substituting \(x=y+h\) leaves a genuine quadratic equation in \(y\), with leading coefficient \(3Ah\ne0\). Therefore
\[
\#\{(x,y)\in\mathbb Z^2:x\ne y,\ P(x)-P(y)=D\}
\le 4\tau(|D|).
\tag{1}
\]

The zero score is not a divisor exception. Off the diagonal it satisfies
\[
A(x^2+xy+y^2)+B(x+y)+C=0.
\]
Set \(U=3Ax+B\), \(V=3Ay+B\). Then
\[
U^2+UV+V^2=3B^2-9AC.
\tag{2}
\]
The left side is the positive-definite Eisenstein norm. If the right side is positive, it has at most \(6\tau(3B^2-9AC)\) representations; if it is nonpositive, there are no off-diagonal solutions. Thus the off-diagonal zero-score fibre is \(O_P(1)\).

Consequently, for any fixed \(q\) and any finite set \(V\subset\mathbb Z\) of \(L\) distinct normalized scores,
\[
\boxed{
\#\{(x,y):x\ne y,\ q\mid x-y,\ (P(x)-P(y))/q\in V\}
\ll_{P,\eta} M^\eta L
}
\tag{3}
\]
whenever \(|x|,|y|\le M\). Every realized difference \(D=qd=P(x)-P(y)\) is automatically \(O_P(M^3)\), so no separate height restriction on \(q\) or on the unused elements of \(V\) is needed. In the B06 scale \(M\asymp n^2\), the right side is \(n^{o(1)}L\).

So the \(O(n^{1+o(1)})\) conclusion for one length-\(n\) AP follows immediately, with no restriction on its step, no assumption \(q\asymp n\), and no noncentrality assumption. The original quadratic-section argument is still needed for its stronger \(O_P(n)\) prime-power conclusion, and can improve longer APs.

If endpoints are drawn from an \(n\)-point root set, add at most \(n\) diagonal pairs. The theorem above counts non-diagonal integer endpoints.

## 2. The section argument for a progression of arbitrary length \(L\)

Keep \(q\asymp n\), root height \(O(n^2)\), and step \(s\le Cn^4\), but let
\[
\mathcal I=b+s\{0,\ldots,L-1\}.
\]
The exact depressed-cubic identity in the owned theorem is unchanged. For a fixed nonzero \(m=(x-y)/q\), the interval for \(S^2\) now has length
\[
\Delta_m=\frac{12|A|s(L-1)}{|m|}.
\]
Using the uniform square-root pitch \(\rho(D_m)\ge\sqrt{D_m}\) gives
\[
N_m\ll_P 4^{\omega(36|A|s)}
\left(1+\sqrt{\frac{L\gcd(m,s)}{|m|}}\right).
\]
Since \(|m|\ll n\), the same divisor average yields
\[
\boxed{
W(\mathcal I)
\ll_P 4^{\omega(36|A|s)}
\left(n+\sqrt{nL}\sum_{r\mid s}r^{-1/2}\right).
}
\tag{4}
\]
Combining (3) and (4),
\[
\boxed{
W(\mathcal I)
\ll_{P,\eta} n^\eta
\min\left\{L,\ n+\sqrt{nL}\right\}
}
\tag{5}
\]
for polynomial-height \(s\). For \(s=\ell^e\), the arithmetic factors in (4) are bounded in terms of \(P\), so (4) is \(O_P(n+\sqrt{nL})\). For squarefree and general smooth-power mixtures they contribute only \(n^{o(1)}\).

At \(L=n\), (3) already gives the \(n^{1+o(1)}\) bound, while (4) gives the epsilon-free \(O_P(n)\) prime-power bound. For \(L\gg n\), (4) is the useful section estimate; the exact-score fibre alone would only give \(L n^{o(1)}\).

## 3. Exact endpoint weights, signed roles, and a pre-exposure menu

Fix one named bank and a menu of at most \(J\) APs, each of length at most \(L\), with steps \(s_1,\ldots,s_J\). Put \(\Sigma_*=\max_j\sum_{r\mid s_j}r^{-1/2}\). The menu may depend on the fixed bank and on data exposed before the counted role, but it must be fixed before that role and the other independent collision roles are integrated. Let \(w_e\) be the original complex endpoint weight of a true chord \(e\), with \(|w_e|\le1\). Define the positive score majorant
\[
a(v)=\sum_{e:\,d(e)=v}|w_e|.
\]
The endpoint-count estimate gives
\[
\|a\|_1\ll M^\eta J\,\min\{L,n+\sqrt{nL}\,\Sigma_*\},
\qquad
\|a\|_\infty\ll M^\eta,
\]
where \(\Sigma_*\) is the maximum divisor sum over the menu's steps. Therefore
\[
E_+(a)=\|a*a\|_2^2
\le \|a*a\|_\infty\|a*a\|_1
\le \|a\|_\infty\|a\|_1^3,
\]
and hence
\[
\boxed{
E_+(a)\ll M^\eta J^3
\min\{L,n+\sqrt{nL}\,\Sigma_*\}^{\,3}.
}
\tag{6}
\]

This majorizes the exact weighted fourth moment without replacing any endpoint weight by an unweighted count. A signed role simply reflects \(v\mapsto-v\), which preserves the same norms. For a mixed four-role exact scalar equality, retain the original signs and apply Hölder to the four role phases; (6) is used only for the marked role, while the other three retain their own fourth-energy bounds.

The bank labels \((p,q,i,j)\) determine the number of named banks, not the number \(J\) of APs inside each bank. There is no intrinsic small bound for \(J\) from those labels alone: with an \(n\)-root set there are at most \(n^2\) distinct chord scores, and a menu of one-point APs can encode every score. Thus a useful \(J\) bound must come from a separate structural rule on how the menu is generated, not from the count of bank labels.

## 4. Comparison with the live main exponent ledger

The current main integration note uses \(M\asymp n^2\), \(P=n^a\), \(Q=n^{1/2+\beta}\), \(O(P^3Q)\) banks, and
\[
B_4=\frac{n^{6+2\delta}}{P^5Q^4}.
\]
Using only the generic exact-score fibre estimate with \(L=n\) gives
\[
\mathcal E_{4,\mathrm{B06}}
\ll M^\eta P^3QJ^3n^3.
\]
It would be strictly below \(B_4\) only if
\[
J^3P^8Q^5\ll n^{3+2\delta},
\]
or, for \(J=n^j\),
\[
\boxed{3j+8a+5\beta<\tfrac12+2\delta.}
\tag{7}
\]

The live main note, notes/actual-chord-score-ap-fourth-cut.md, already proves the stronger bound
\[
\mathcal E_{4,\mathrm{AP}}
\ll M^\eta J^3n^3Q\left(1+\frac{L}{K^2}\right)
\]
by using actual light own \(p\)-rows and the native derivative-unit lift. Its baseline condition is
\[
3j+5a+5\beta<\tfrac12+2\delta.
\]
Thus B06's generic score-fibre argument does not replace the main small-\(Q\) cut: it loses the three powers of \(P\) supplied by the actual own-row geometry. The B06 section bound is an independent no-derivative interface for \(q\asymp n\), and a potentially useful long-window estimate, not a stronger main-proof theorem.

## 5. Valuation-sensitive square-root pitch

The old uniform pitch \(\prod_{p^e\parallel D}p^{\lceil e/2\rceil}\) is safe but not optimal. Let \(p^e\parallel D\), and write \(v=v_p(c)\).

- If \(v\ge e\), the roots of \(z^2\equiv c\pmod{p^e}\) lie in one class modulo \(p^{\lceil e/2\rceil}\).
- If \(v=2t<e\), there are no roots when \(v\) is odd. When \(v\) is even, there are at most two classes for odd \(p\) (four for \(p=2\)) modulo \(p^{e-t}\).
- In particular, a unit target has full pitch \(p^e\), not merely \(p^{\lceil e/2\rceil}\).

Taking the product of these local pitches gives \(\rho(D,c)\); roots lie in at most \(4^{\omega(D)}\) classes modulo \(\rho(D,c)\). In the B06 section, the exact target is
\[
c_m\equiv \frac{R_m}{g_m}
\left(\frac{3m}{g_m}\right)^{-1}\pmod{D_m},
\quad
R_m=36Ab-m(9A^2q^2m^2+4K).
\]
Thus the refined per-section count is
\[
N_m\ll 4^{\omega(D_m)}
\left(1+\frac{\sqrt{\Delta_m}}{\rho(D_m,c_m)}\right).
\tag{8}
\]

This separates squarefree and prime-power behavior: for squarefree \(D_m\), every nonempty root class has full pitch \(D_m\); for a prime power, a unit target has full prime-power pitch, while only a high-valuation target falls back to a shorter pitch. The remaining global difficulty is not the local root count but proving that the real lift intervals do not align for too many different \(m\).

## 6. Coprime-lift audit and current open point

For a fixed section the exact identity implies
\[
m\mid 36A(b+sj).
\]
It is false that \(\gcd(m,s)=1\) forces \(m\mid b\): already \(m=5,s=4,b=1,j=1\) has \(\gcd(m,s)=1\) and \(m\mid b+sj=5\), but \(m\nmid b\). The correct statement is that \(j\) lies in one residue class modulo \(m/\gcd(m,36A)\) in this coprime case. For general \(g=\gcd(m,s)\), after the necessary divisibility by \(g\), the modulus is reduced only by the fixed coefficient gcd; this recovers the familiar \(1+ng/m\) divisor count, not a divisor bound for \(m\) itself.

The finite exact search in the accompanying experiment uses \(P(T)=T^3\), \(q=n\), endpoints \(1\le y<x\le2n^2\), and checks every residue class and every length-\(n\) window for \(s=\lceil n^{2.2}\rceil,n^3,n^4\). For \(n=24,30,40,50,60,80,100\), the maximum observed occupancies are small (at most 17 overall and at most 12 after restricting both endpoints to \(x,y\ge n^2/2\)); the coprime-\(m\) maxima are smaller. This is only a finite stress test, not a uniform theorem or evidence of an asymptotic exponent.

**Live successor:** use (8) together with the exact real lift interval to prove a power saving for a genuinely noncentral large-step sector, or construct a family with \(\gg n\) actual chords in one such AP. Keep the exact-central case \(b=0\), squarefree steps, and high-valuation prime-power targets separate. No sublinear noncentral theorem is claimed yet.
