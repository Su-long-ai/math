# Two separately matched raw pairs on just one physical side

**Unconditional mainline advance, not the complete scalar eighth.** This strictly widens [the one-class one-side cut](one-sided-physical-large-modulus.md): the two positive-negative raw-root pairs may occupy completely different residues. It also yields a standalone target for two independently matched halves with *different* moduli. The proof uses exact oriented cubic chords, original positive counting measure, and a divisor sum on the actual scalar, not a model of uniformly random residues.

Let \(E=\sum_t R_A(t)^2\), \(R_A(t)=\#\{(x,y,u,v)\in A^4:P(x)-P(y)-P(u)+P(v)=t\}\), \(A\subset[-O(M),O(M)]\) of diameter at most \(M\), \(n=|A|\), P a fixed integral cubic. Here \(M\ge2\), \(2\le D_0\le M\) and \(H=1+M/D_0\). Loss \(L=M^{o(1)}\) means an arbitrarily small fixed power with constants depending on P and that power.

A clean first record is marked if \(P(x)\ne P(y),P(u)\ne P(v),t\ne0\) and for some arbitrary integer \(D\ge D_0\),
\[
 D\mid (x-y),\qquad D\mid (u-v).
\]
A choice of matching of the two plus and two minus slots costs only a fixed symmetry factor. No relation \(x\equiv u\bmod D\) is assumed.

1. The original positive mass with one clean marked side and an unrestricted opposite side is at most
\[
 L n^{3/2} H\sqrt E.
\]
2. If both sides are clean marked, without requiring the same D on the two sides, their entire positive mass is at most
\[
 L n^3 H^2 .
\]
In particular at \(D_0\ge M/n\) (2) reaches \(Ln^5\) outright, and (1) is at most \(Ln^{-\delta/2}E\) when \(E\ge n^{5+\delta}\). At \(M\asymp n^2\), \(D_0=q_{\min}^2\asymp n^{1+2\beta}\), \(0<\beta<1/2\), the savings relative to these thresholds are \(n^{-2\beta}\) and \(n^{-4\beta}\), respectively. The power comparisons assume polynomial height in n.

**Proof.** Fix D. The actual set of oriented nonzero-score chords and its cardinality are
\[
 V_D=\{(x,y)\in A^2:D\mid x-y,\ P(x)\ne P(y)\},\quad S_D=|V_D|.
\]
Write \(s(c)=P(x)-P(y)\), \(j(c)=(x-y)/D\) for c in this set, and \(R_D(t)=\#\{(c,c')\in V_D^2:s(c)-s(c')=t\}\). This is the exact four-root matching histogram, including multiplicity. Its support is contained in the multiples of D because \(D\mid P(x)-P(y)\). Put \(H_D=\lfloor M/D\rfloor\). We claim
\[
 \boxed{\sum_t R_D(t)^2\ll L(1+H_D)S_D^2.}\tag{1}
\]
Let \(F_D(\alpha,\beta)=\sum_{c\in V_D}e(\alpha s(c)+\beta j(c))\). Expand \(\int|F_D(\alpha,0)|^4\,d\alpha\) by the gap-index difference h of the first two of its four chords. There are at most \(4H_D+1\) possible h. Each term is the h-th beta Fourier coefficient, integrated in alpha, of the **nonnegative** \(|F_D(\alpha,\beta)|^2|F_D(\alpha,0)|^2\); its absolute value is bounded by the zero coefficient. By orthogonality the latter is precisely \(\sum_t C_D(t)R_D(t)\), where \(C_D\) additionally requires equal integer gaps on the first chord pair. No imaginary part, conditional frequency average or sign assumption is discarded.

If \(t\ne0\), equality of gaps \(g=x-y=u-v\) forces
\[
 4t=g[(x+y)-(u+v)][3a((x+y)+(u+v))+4b],
 \qquad P(X)=aX^3+bX^2+cX+d .
\]
All three factors are nonzero, and their values recover both ordered chords with \(L\) ambiguity. Hence \(C_D(t)\ll L\). At \(t=0\) a fixed first chord has at most two equal-gap equal-score partners (nonzero admissible gap; finite difference of a cubic is a quadratic). Thus \(C_D(0)\le2S_D\). The usual nonzero binary score divisor bound also gives \(R_D(0)\ll L S_D\): every score here is nonzero and attained by at most L oriented chords in all of A. Finally \(\sum_t R_D(t)=S_D^2\). This proves (1).

Two summations, on different physical objects, are essential:
\[
 \sum_{D\ge D_0}S_D\ll L n^2,\qquad
 \max_{D\ge D_0} S_D\le 2n M/D_0 .
\]
The first attaches divisors only to an actual nonzero raw gap; the second counts possible raw mates of each root at spacing D. By (1),
\[
 \sum_{D\ge D_0}\sum_t R_D(t)^2\ll L n^3 H^2.
\]
Write \(U(t)\) for the true number of clean marked records as a *union*, with one fixed matching. For \(t\ne0\),
\[
 U(t)^2\le\Big(\sum_{D\mid t,\ D\ge D_0} R_D(t)\Big)^2
       \le \tau(|t|)\sum_{D\mid t,\ D\ge D_0} R_D(t)^2 .
\]
This second divisor charge uses the *actual scalar*, whose magnitude is \(O_P(M^3)\), NOT a second independent random prime. It gives \(\|U\|_2^2\ll Ln^3H^2\). Pair with the actual \(R_A\) by Cauchy for (1. of statement), or with the union on the other side for (2.); relabelling the two possible matchings affects only a constant. This argument includes repeated roots across the chords. It also survives arbitrary additional masks/weights bounded by one on each physical pair, but does not reconstruct antecedent weights from their projections.

**Exceptional scores.** The t=0 slice costs \(R_A(0)^2\ll L n^4\) before any restriction. For a marked first quartet with one zero-score chord, at nonzero t its number is at most \(O(n)L\) (the other chord has fixed score); summing against \(R_A(t)\) costs \(Ln^5\). Thus these exceptional original pairs cost at most the target regardless of D. They are not included in the stronger strict saving in (2) for \(D_0\gg M/n\).

**Actual source interface.** Both \(R_A,R_B\) of [the same-stationary-root extraction, (15)–(18)](five-root-stationary-pq2-raw-supplier.md) come with this *two-pair* marking at \(D=q^2\). The two B-column raw classes need not coincide. Their two constituent chord scores are nonzero on the retained six-distinct nonzero binary-score source, and the new scalar is \(W_1-W_2\ne0\). Hence all distinct true projected pairs of this stationary type together are at most \(L n^{5-4\beta}\) at critical height. The finite-to-one antecedent statement on its nonzero stationary-score-difference lane is in [the preceding note](one-sided-physical-large-modulus.md); it is not needed for (1) or (2). The known stationary lower is measured against the selected *six-root* mass in a different space and is much smaller than this upper for small excess. No claim that the original arbitrary-input counterexample is predominantly marked or that the scalar theorem follows.

In contrast, knowing only \(D\mid t\) does **not** make the two chord gaps multiples of D. On a bank-first raw-injective prime, literal raw congruence even equates endpoints, whereas score-difference-row matching need not. Do not use this as a bound on general scalar pairs at levels divisible by D.

[Exact executable regression](../experiments/two-gap-modulus-cut.js). Columns: n,D0,E,clean marked union against unrestricted partner, same with modulus multiplicity, contribution with the two raw residues unequal with multiplicity, sum of nonzero restricted squared energies, sum of actual marked chord populations. Finite check verifies (1)'s exact pre-divisor majorant and the scalar-label Cauchy.

```
11 4 304215 12702 13456 6140 3268 100
11 5 326403 45824 54518 9028 22572 160
12 49 384660 22904 27354 1088 9602 178
```
