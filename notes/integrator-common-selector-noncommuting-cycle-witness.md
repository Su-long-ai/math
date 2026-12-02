# B04 checkpoint 05 — noncommuting return maps under common exact selectors

**Status:** the first exact common-\((p,t,T,\eta)\) shared-anchor commutator witness is now constructed. Two genuine integer-root cycles for \(P(X)=X^3+X\) have the same exact \(t\), the same primitive determinant \(T\), and the same lifted-root shift. Their return germs have a nonzero quadratic commutator coefficient. This rules out any proposed local identity/commutativity consequence based only on those common selectors. It is still a finite witness, not an aggregate saving.

## 1. Exact common-selector data

Take
\[
p=20231,\qquad P(X)=X^3+X,\qquad t=40462=2p.
\]
The prime \(p=20231\) is prime. For an edge record \((A,B,C,D)\), use A05's depressed-cubic coordinates
\[
s=A+D,\quad r=B+C,\quad
a=A^2-AD+D^2+1,\quad b=B^2-BC+C^2+1,
\]
\[
g_0=\gcd(s,r),\qquad h_0=\gcd(a,b),\qquad T=t/(g_0h_0).
\]
Every edge below has
\[
(g_0,h_0)=(1,2),\qquad T=20231=p,
\qquad p\nmid s r a b.
\]
Thus the common exact determinant and first-prime divisibility are genuine, and \(p\parallel t\).

The two directed physical cycles, with each tuple ordered as \((D,C,A,B)\) (graph edge \(D\to C\), companions \(A,B\)), are
\[
\mathcal C_F:\quad
(29,6,44,41),\ (6,35,45,20),\ (35,29,28,2),
\]
\[
\mathcal C_G:\quad
(29,41,44,6),\ (41,48,50,35),\ (48,29,17,37).
\]
Their graph cycles are
\[
29\to6\to35\to29,\qquad
29\to41\to48\to29.
\]
Each edge satisfies the exact identity
\[
P(A)-P(B)-P(C)+P(D)=40462.
\]
The shared primitive entries \((s,r,a,b)\bmod p\), edge by edge, are
\[
\begin{array}{c|rrrr}
\mathcal C_F& s&r&a&b\\\hline
1&73&47&1502&1472\\
2&51&55&1792&926\\
3&63&31&1030&788
\end{array}
\qquad
\begin{array}{c|rrrr}
\mathcal C_G& s&r&a&b\\\hline
1&73&47&1502&1472\\
2&91&83&2132&1850\\
3&65&66&1778&1138
\end{array}
\]
and every displayed entry is nonzero modulo \(p\).

## 2. The common lifted-root shift

Write
\[
P(x)=\rho_x+pL_x,\qquad 0\le \rho_x<p.
\]
For every one of the six records, direct integer calculation gives
\[
\rho_A+\rho_D-\rho_B-\rho_C=0,
\]
\[
L_A+L_D-L_B-L_C=2.
\]
Since \(K=t/p=2\), all six records have exactly the same A05 lifted shift
\[
\boxed{
V_p(A)+V_p(D)-V_p(B)-V_p(C)
=(0,2)=(p\eta,K-\eta),\qquad \eta=0.
}
\]
This is not merely a congruence-level coincidence: both coordinates are exact integers.

## 3. Rainbow labels and the precise overlap

For each edge define the original score row \(g=P(A)-P(B)\bmod p\), the cross-transition row
\[
\rho=P(C)-P(A)\equiv P(D)-P(B)\pmod p,
\]
the Jacobi phase \(\Omega/g\), the crossed ratio \(\beta=(L+\alpha-1)/L\), and the finite tangent slope \(\ell=dW'/dW\), where
\[
\alpha=(A-B)/(C-D),\qquad L=(B-D)/(C-D),\qquad W(u)=3u.
\]
All quantities are computed modulo \(p\). Their values are:

| Label | \(\mathcal C_F\) | \(\mathcal C_G\) |
|---|---|---|
| \(g\) | 16266, 2226, 1739 | 4082, 1216, 14933 |
| \(\rho\) | 16149, 12433, 2438 | 3965, 5821, 19488 |
| \(\Omega/g\) | 6458, 5190, 11927 | 11893, 20040, 14428 |
| \(\beta\) | 3375, 5781, 9809 | 13194, 13487, 9197 |
| \(\ell\) | 19434, 15561, 1014 | 5695, 1232, 2954 |

Each label is rainbow within each cycle, and the two cycles' label sets are disjoint in every row of the table.

The graph-vertex sets intersect only at the common anchor \(29\). The full physical root sets are
\[
R_F=\{2,6,20,28,29,35,41,44,45\},
\]
\[
R_G=\{6,17,29,35,37,41,44,48,50\},
\]
so
\[
R_F\cap R_G=\{6,29,35,41,44\}.
\]
Thus four additional physical roots are reused across the two cycles (as graph vertices in one cycle and/or companions in the other). This witness is **not** root-disjoint across cycles except at the anchor. Each cycle separately has nine distinct physical roots and three four-distinct records.

## 4. Return germs and the commutator

The common graph anchor is \(D_0=29\), so the centered coordinate is
\[
x=W-W_0,\qquad W_0=3\cdot29=87.
\]
For each edge, expand the actual switch conic
\[
A_2(W'-W)^2+3A_1W(W'-W)+3(\alpha-1)(W^2+3)=0
\]
at its physical point, choose the unique local branch with \(c_{01}\ne0\), and compose the three edge germs around each cycle. Modulo \(20231\), the resulting return maps are
\[
\boxed{
F(x)=4810x+5110x^2+16277x^3+4243x^4+11705x^5+O(x^6),
}
\]
\[
\boxed{
G(x)=1314x+19291x^2+6896x^3+9485x^4+15904x^5+O(x^6).
}
\]
For
\[
[F,G]_{\rm loc}=F^{-1}\circ G^{-1}\circ F\circ G,
\]
the general quadratic-jet formula gives
\[
\kappa_2(F,G)
=\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}
=728\pmod{20231}.
\]
Direct truncated-series inversion and composition verifies
\[
\boxed{
[F,G]_{\rm loc}(x)
=x+728x^2+4855x^3+4554x^4+1035x^5+O(x^6)
\pmod{20231}.
}
\]
In particular, the common exact \((p,t,T,\eta)\) selectors do **not** force the two shared-anchor return germs to commute or their commutator to have zero quadratic jet.

## 5. Regression and scope

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_common\_t\_T\_two\_cycle\_commutator.js}
\]
The standard-library regression checks primality of \(p\), all six exact \(t\)'s and gcd normalizations, all \(p\)-unit primitive entries, the exact common lifted shift, the physical graph/root intersections, all five rainbow/disjoint label families, every conic point and local tangent, the two return germs, and the full commutator through degree five.

Important limitations:
- these are two length-three cycles, whereas A05's Janzer packing supplies even cycles;
- four non-anchor physical roots are reused across the cycles;
- this is one finite exact witness, not a positive-proportion statement or a superlinear family;
- no \(1/N_g\)-weighted aggregate estimate, signed cancellation theorem, or scalar-eighth closure is obtained.

The next test is to impose the even-cycle and cross-cycle root-separation requirements while retaining the same exact \((p,t,T,\eta)\), then test whether nonzero commutator jets persist on a growing family. The arithmetic success here means B04 should no longer spend effort trying to prove that the common exact selectors force \(\kappa_2=0\): that proposed implication is false.

No primary-owner files or global \`STATUS.md\`/\`HANDOFF.md\` were edited.

## Mainline scale audit

The union of the two displayed cycles' physical roots has 13 elements and maximum root 50, while (p=20231). Thus this is a small exact modular witness, not a critical (M\asymp p\asymp n^2) family. Its full physical root sets intersect in five elements, not only the shared graph anchor. These limitations are part of the regression contract and must not be silently dropped.


## 6. Jet-invariant values for the common-selector witness

For the B04 common-selector witness, the return-germ coefficients are
\[
(\lambda_F,A_F)=(4810,5110),\qquad
(\lambda_G,A_G)=(1314,19291)\pmod{20231}.
\]
Using the invariant from (2),
\[
I(F)=\frac{A_F}{\lambda_F(1-\lambda_F)}=4588,\qquad
I(G)=\frac{A_G}{\lambda_G(1-\lambda_G)}=17340.
\]
The quadratic commutator identity factors as
\[
\kappa_2(F,G)
=(1-\lambda_F)(1-\lambda_G)\bigl(I(G)-I(F)\bigr)
=728\pmod{20231}.
\]
Thus this exact common-selector witness also explicitly shows that the non-unit tangent invariant \(I\) is not forced to be constant by the selectors alone. Its odd-cycle and root-overlap limitations remain as recorded in the witness note.


## Even-cycle extension and critical-scale injective core

The same exact selector cell also contains a directed even 4-cycle and a 3-cycle sharing one graph anchor. In B04 edge order ((D,C,A,B)), the cycles are

\[
\begin{aligned}
Q={}&((41,48,50,35),(48,37,17,29),\\
&\quad(37,20,1,13),(20,41,131,129)),\\
T={}&((41,35,50,48),(35,29,28,2),(29,41,44,6)).
\end{aligned}
\]

Every edge has
\[
p=20231,\quad t=40462=2p,\quad
(g_0,h_0)=(1,2),\quad T=t/(g_0h_0)=p,\quad \eta=0,
\]
and lifted shift ((p\eta,K-\eta)=(0,2)). Both cycles are simple and individually rainbow in (g), crossed color, (Omega/g), (eta), and tangent slope. Those five label sets are also disjoint between the two cycles.

At the common graph anchor (41), the return germs through degree five are
\[
F_Q=(0,4669,14168,11811,15152,19372),\
F_T=(0,4803,12333,8129,14775,18757),
\]
and
\[
[F_Q,F_T]=(0,1,15135,12402,5399,1943).
\]
In particular, the quadratic commutator coefficient is (15135\ne0\pmod{20231}).

The graph cycles intersect only at (41), but their full physical root sets intersect in
\[
\{29,35,41,48,50\}.
\]
Their minimum projective height over both switch ratios is (3), below the high-height threshold (sqrt p/4). Thus this is not a high-height or root-private pair.

There is, however, an injective critical-scale core containing both cycles. Their selected root union is
\[
A_0=\{1,2,6,13,17,20,28,29,35,37,41,44,48,50,129,131\}.
\]
Greedily add 126 residues (u\in[1,p-1]), first taking (p-1), while requiring (u\notin A_0) and (u^3+u\pmod p) unused. This gives (|A|=142), (M=20230=p-1), and (P(A)\pmod p) injective. Hence
\[
p/n^2=1.0033\ldots,\qquad M/n^2=1.0033\ldots,\qquad M/p=0.99995\ldots.
\]
The extra roots do not change the selected records or their exact selectors.

This improves the previous triangle-only witness: a common-selector noncommuting pair can contain an even cycle and live inside a critical-scale injective core. It still does not supply two even cycles, high projective heights, root-private companions across cycles, or a growing family. The new fixture is added to the mainline regression.
