# Exact alternate H′ forecasts with early-arithmetic numerator control

**Unrestricted scalar eighth moment OPEN.** A prescribed exact alternate \(H'\) value of arbitrary actual height has a true original-weight near-fifth-power bound when two explicit effective numerator gcds are small. Large fitting coefficients do not hurt if their relevant primes are the genuine signed-private and noncritical ones. This is a different receiver from a congruence on the [same-native mixed \(H'\) operator](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md), and from the denominator-only receivers for recut \(H\)-ratios or relative \(V\). No short exact forecast or arithmetic-good numerator is claimed to be supplied.

## 1. Actual data and the exact divisibility

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(f(z)=z^3+\kappa z\) fixed, \(L=M^{o(1)}\), with \(\kappa\) integral here (fixed rational coefficients can be scaled once). In the same true crossed setup the two shores are \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\) of exact common crossed lag \(C\). Write \(d_1=x-X,\ d_2=y-Y,\ c=u-U,\ d=v-V\). Keep the true private stock and alternate open \(d_1-c,d_2-d\ne0\), and forecast the exact nonzero
\[
 H'_E(F)=
 A_E(u,U)
   \left[\frac{x-u}{d_1-c}+\frac{y-v}{d_2-d}-1\right],
 \qquad A_E(u,U)= f(U)-f(u)+f(x)-f(X).
\tag{1}
\]
This is the [alternate literal H](https://github.com/Su-long-ai/math/blob/d90ea389cb5b4becb53ca93e6240869844fcfb54/notes/support-native-hks-alternate-additive-not-old-fold.md) of the same eight roots. In particular it is not in general a function of the old native score-ratio fold.

For each whole true source \(E\), prescribe a *nonzero rational* \(P/Q\) in lowest terms, independently of \(F\). Only attained values matter and these automatically have polynomial height in \(M\). Discard the degenerate \(A_E(u,U)=0\) for this nonzero code (it gives no matches). With one genuine target head \(u\) now frozen for counting, put
\[
 Z_0=u-d_1,\qquad A_0=A_E(u,Z_0)=3d_1(x-u)(X+u).
\]
The identity for \(A_0\) follows by subtracting the two actual cubic differences with common gap \(d_1\). From (1) clear its two raw denominators and \(Q\). Writing \(A_U=A_E(u,U)\), one obtains the weak but crucial integer divisibility
\[
             A_U\mid P(U-Z_0)(d_2-d).                         \tag{2}
\]
No assumption is made about coprimeness of the literal denominators. For fixed \(E,u\), apart from at most two exceptional \(u\) at \(A_0=0\), define the actual labels
\[
       g=\gcd(A_U,U-Z_0)\mid A_0,\qquad
       g_0=\gcd(A_U,P)\mid P .
\tag{3}
\]
Both are in genuine subpower menus after \(E,u\). Indeed \(g\) divides the difference \(A_U-A_0\). Formula (2) implies
\[
    U\equiv Z_0\bmod g,\quad A_U\equiv0\bmod g_0,\quad
                      |A_U|\ll M g g_0,                         \tag{4}
\]
because \(A_U\mid g g_0(d_2-d)\): verify prime by prime by truncating the valuations of the first two factors in (2). At the at most two exceptional \(u\) for each true source, one may instead choose the actual \(U\) at cost \(n\). Then \(C,u,U\) determine the exact second alternate chord score and read \((v,V)\) up to \(L\). If that score is zero, private distinct roots must solve \(v^2+vV+V^2+\kappa=0\), a fixed definite equation with \(O_\kappa(1)\) such pairs. The exceptional source/head budget is therefore \(Ln^5\). We use \(d_1\ne0\), as holds on the true private stock.

## 2. Derivative and overlap controls

Put \(R=\gcd(g,g_0)\) and \(D=\gcd(f'(U),g_0)\). Fix labels \(g,g_0,D\); there are at most \(L\) choices. The congruence \(A_U=0\bmod g_0\) has at most \(3^{\omega(g_0)}D^2\) possible residues with this derivative label. In fact at \(p^e\Vert g_0\), put \(d_p=\min(e,\nu_p(f'(U)))\). If \(e\le 2d_p\) use the trivial \(p^e\le p^{2d_p}\) bound. If \(e>2d_p\), strong Hensel lifting gives a \(p\)-adic zero of the cubic congruence within \(p^{-(e-d_p)}\) of \(U\); each of the at most three zeros costs at most \(p^{d_p}\) residues modulo \(p^e\). Combine the branches by CRT. This proof includes the small bad characteristics and all positive powers of the effective gcd, not just its radical.

Intersect these candidate residues with \(U\equiv Z_0\bmod g\). Each intersection has step \(\operatorname{lcm}(g_0,g)=g_0g/R\). On either real tail \(|U|\ge U_*\ge C_\kappa\), \(f'(U)\gg U_*^2\); the size condition in (4) therefore restricts \(U\) to at most two intervals, each of length \(O(M g_0 g/U_*^2)\). The number of true \(U\)'s per \(E,u\) is at most
\[
                  L D^2(1+M R/U_*^2).
\]
Once \(U\) is given, the exact opposite score \(\ell-C\), \(\ell=f(u)-f(U)\), reads \((v,V)\) up to \(L\) as above. Thus with actual effective bounds \(D\le D_*,R\le R_*\), the total on this tail is at most
\[
                 L n^5 D_*^2(1+M R_*/U_*^2).                 \tag{5}
\]
This is a source-adaptive exact prediction theorem, not an assertion that a short residue set determines the exact value \(P/Q\).

A useful version allows \(P=P_{\rm g}P_{\rm b}\). Take \(g_0=\gcd(A_U,P_{\rm g})\), \(b=\gcd(A_U,P_{\rm b})\); (4) becomes \(|A_U|\ll M g g_0 b\), and the last factor in (5) is \(1+M R_*b_*/U_*^2\) if \(b\le b_*\). The divisor labels have the same \(L\) budget. In particular if every prime in \(P_{\rm g}\) is a unit on both \(3d_1(x-u)(X+u)\) and \(f'(U)\) in the actual octet, then \(R=D=1\) for this part at all powers, even when \(|P_{\rm g}|\) is large. An actual signed-raw-private, noncritical prime bank away from 3 suffices for these two tests on this orientation, provided it really covers the relevant numerator primes. The split may be source-predicted; even if selected later, its possible values are bounded by the divisors of the single already prescribed \(P\). None of these hypotheses may be deduced from a signed local value alone.

## 3. Taking the large target root, and the real low branch

The maximum absolute target root can be chosen as the unknown \(U\) at the cost of four orientations, without changing this exact alternate \(H'\). Swapping the two crossed chords on both shores changes \(C\) to \(-C\), swaps the two alternate gap-pairs and changes both the alternate score factor and the quadratic numerator sign, so \(H'\) is unchanged. Reversing both chords on both shores exchanges the two alternate pairs in (1); their exact \(C'\) factors agree by the genuine crossed lag equality. Together these operations act transitively on the four target roots. A prescription after the original whole source remains one prescription after each fixed inverse permutation.

Taking \(U_*=n\) (bounded \(n\) is trivial), any remaining target row whose four roots have \(|z|<n\) belongs to an actual small palette \(A_0\subset[-n,n]\). Its own real crossed square is at most \(Ln^5\) by [Hughes–Wooley, Theorem 4.1 (4.2)](https://arxiv.org/pdf/1911.12262#page=10); the bound is for the same cubic and a true supported dictionary, not a height claim on the other shore. Cauchy in the common exact \(C\) pays this mixed small-target contribution by \(L n^{5/2}\sqrt T\), where \(T\) is the full original crossed \(C\)-square.

Therefore at critical \(M\ll n^2\), the total weight of one forecast under effective bounds \(D_*,R_*,b_*\) is
\[
          \ll L\left[n^5D_*^2(1+R_*b_*)+n^{5/2}\sqrt T\right].
\]
The second term is already power-small on any \(T\ge n^{5+\delta}\). On the first, subpower effective gcds suffice at that scale; so would a short true source menu with a suitable fixed-power slack in the displayed exponents. The proof is a genuinely new exact cut with an independent arithmetic hypothesis: currently neither source coverage by a small exact alternate-value menu nor the necessary effective numerator conditions are guaranteed on the surviving signed stock. The noncritical modular \(H'\) bound from the companion operator note alone supplies neither.

[Exact regression](https://github.com/Su-long-ai/math/blob/1f9ed7f0d3013a013f03d3bd85ad50198de152ec/experiments/native-hks-alternate-exact-numerator-check.js): 1,800 physical exact mixed octuples (900 pure), all four genuine alternative orientations, actual nontrivial good numerator-factor tests, and 2,184 quantitative prime-power Hensel checks. These certify the integer identities, not the presence of a short forecast on any excess.
