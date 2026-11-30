# Full weighted closure of the original triple cube-class stratum

This note closes the **marked same original cube-class stratum** for a fixed integral cubic, not the unmarked eight-slot problem. It replaces the need to estimate the complete mixed-cube moments in [weighted-triple-mixed-cube-mean.md](weighted-triple-mixed-cube-mean.md) and [weighted-triple-full-modulus.md](weighted-triple-full-modulus.md). The key is to keep the actual common root in the coefficient mean.

Let \(A\subset[1,M]\) have \(n=|A|\). Apply the fixed depression of \(P\), and on its one-sign tail let \(X,Y,Z\) be actual signed depressed roots, with a specified sign in each slot. Write
\[
 F(T)=T^3+kT,\quad S=X+Y+Z,\quad
 D=(X+Y)(Y+Z)(Z+X)=dV^3,\quad
 L=F(S)-3dV^3,
\]
where \(d>0\) is cube-free and \(D,V\ne0\). The score \(L\) differs from the scaled original signed score by a fixed sign-pattern constant. For actual triple weights \(r_d(L)\), we prove for \(k\ne0\)
\[
 \sum_{d,L}r_d(L)^2 \ll_{P,\eta} M^\eta(n^3+ M^{1/2}n^2).
 \tag{1}
\]
The bound is \(O(M^\eta n^3)\) at \(n\gtrsim\sqrt M\). We work on the fixed one-sign tail and on pairwise distinct actual root magnitudes; fixed head slots may be removed by the earlier fixed-endpoint bounds in the eighth-moment application. Repeated magnitudes inside a tail triple with \(D\ne0\) are also covered below. Cases \(D=0\) do not have the marked nonzero cube class.

By the exact Young reduction in [weighted-original-triple-class-mean.md](weighted-original-triple-class-mean.md), (1) for each sign pattern implies \(O_{P,\eta}(M^\eta(n^5+M^{1/2}n^4))\) actual eight-slot collisions with the same original \(d\) on the two marked triple sides. In particular this is the \(n^5\) scale at \(n\gtrsim\sqrt M\). For \(k=0\), the pointwise cubic norm argument in [triple-pair-product-powerclass-cuts.md](triple-pair-product-powerclass-cuts.md) gives \(O(M^\eta n^3)\) in (1) and \(O(M^\eta n^5)\) for the marked eighth moment at all densities, with its finitely many exceptional fixed levels treated as there. Henceforth \(k\ne0\).

## 1. Pointwise tools and exceptional labels

At a fixed \((d,L)\), the plane equation \(F(S)-L=3dV^3\) is absolutely irreducible: a degree-three binomial in \(V\) over \(\mathbb C(S)\) can factor only if \(F(S)-L\) is a rational-function cube up to a scalar, impossible with nonzero depressed linear coefficient. In particular the standard unequal-box integral curve estimate in [weighted-original-triple-class-mean.md, §2](weighted-original-triple-class-mean.md) gives the following rule. If \(S\) is in \(M^{o(1)}\) residue progressions of pitch at least \(Q\), there are
\[
 O_{P,\eta}\!\left(M^\eta[1+(M/Q)^{1/3}]\right)
 \tag{2}
\]
actual triples at the label. Indeed on each stride \(S=s_0+QT\) the affine equation retains its two nonzero top monomials \(T^3,V^3\), so [Browning–Heath-Brown's formula (3)](https://arxiv.org/pdf/math/0506497) is at most the cube root of the \(T\)-side; one fixes the bounded coordinate directly if needed. Each \((S,V)\) gives divisor-many ordered actual triples by factoring \(D\). The pitch \(\operatorname{rad}(d)\) always works, since \(F(S)\equiv L\) modulo each of its primes. In particular \(\operatorname{rad}(d)\ge M\) closes pointwise.

There are only finitely many exceptional levels \(L=0\) or \(\Delta_L=-4k^3-27L^2=0\). Each costs \(O(M^\eta n^2)\) in (1): fixing one actual endpoint gives a nonzero residual signed two-root score on the tail, since for a zero pair score
\[
 F(X)+F(Y)=(X+Y)(X^2-XY+Y^2+k)
\]
would force \(X+Y=0\), excluded by \(D\ne0\). A nonzero two-root score has divisor-many representations by the displayed identity. The same argument bounds a general fixed score by \(O(M^\eta n)\). Remove the finitely many actual root values with \(F'(X)=0\) by counting their total triple mass \(O(n^2)\) and using the just-proved \(O(M^\eta n)\) fixed-score bound. Repeated magnitudes inside a triple have mass \(O(n^2)\) and use the same bound. These facts do not remove coincident roots between the two triples, which are allowed in the weighted mean.

All fixed finite sets of small/bad primes below, such as primes dividing \(6k\), can be included in the fixed prime-support part at subpower or constant cost. A \(p\)-valuation of an individual cube-free coefficient is in \(\{0,1,2\}\).

## 2. Regular cancellation support: weighted actual cells, no packing loss

Write the original actual pair sums as \(u_i=e_i t_i^3\) with \(e_i>0\) cube-free, so \(\prod_i e_i=d c^3\) and \(V=c\prod_i t_i\). Let \(q\) be the square-free product of primes outside the fixed bad-prime set which divide \(c\), divide exactly two actual pair sums, and are simple at \(S\), meaning \(F'(S)\not\equiv0\pmod p\). A cancellation prime divides at least two actual pair sums because the individual cube-free exponents sum to at least three. When it divides exactly two, one of them is divisible by \(p^2\), and its exponent in \(c\) is exactly one. Designate a squared edge and another vanishing edge at each \(p\mid q\), with deterministic tie-breaking. At every such \(p\), all three roots are \(\pm S\) modulo \(p\), and their squares agree.

Fix a dyadic branch \(\operatorname{rad}(d)\asymp M^\rho\), \(0\le \rho\le1\), and suppose the regular marker satisfies
\[
 q^3\operatorname{rad}(d)\ \ge\ M .
 \tag{3}
\]
A fixed constant-factor change in (3) is immaterial. For each root role \(i\), define its cell modulus \(q_i=\prod_{p\mid q}p^{a_i(p)}\), where \(a_i(p)=2\) if the role is on the designated squared edge and \(a_i(p)=1\) otherwise. For fixed \(q\) and orientations, the actual values of the other two roots determine the unknown role's residue modulo \(q_i\): use its known opposite endpoint of the squared edge modulo \(p^2\) when it lies on that edge, or the other vanishing edge modulo \(p\) otherwise. Prime orientations may vary, so no single common squared edge or secondary edge is assumed.

Assign a triple to the mark \(B\) consisting of \(q\), the orientations, and a role-cell of **maximum actual size** among the three role-cells it uses. Let \(m_B\) denote this size; the unique residue in the marked role modulo \(q_i\) is part of the mark. For fixed \(B,(d,L)\), denote the actual triple count by \(r_B(d,L)\). Hensel lifting and (3) give
\[
 \sup_{d,L}r_B(d,L)\ll M^\eta .
 \tag{4}
\]
Indeed for \(p\mid q\), \(p\mid V\), so \(F(S)\equiv L\pmod{p^{3+v_p(d)}}\), and the simple roots lift uniquely there. Combine with \(\operatorname{rad}(d)\) at other primes. The resulting pitch is at least \(q^3\operatorname{rad}(d)\). For fixed \(S\), factor the prescribed \(D\) to recover the actual triple.

Here are two actual incidence bounds for these moving marks.

* **At a fixed label.** If \(r_B(d,L)>0\), every actual magnitude \(x\) in the marked cell has \(x^2\equiv S^2\pmod q\), even if it is not an endpoint of the exhibiting triple, because the cell already fixes its residue modulo \(q\). Thus \(q\mid (F(x)-L)(F(x)+L)\). For a nonexceptional \(x\) there are divisor-many \(q\)'s; the orientations have \(M^{o(1)}\) choices and the marked cell is determined by \(x,q,\) orientations and role. The exceptional set \(F(x)=\pm L\) has at most six magnitudes. Discard these from the weight count in each cell of size at least thirteen, losing at most half its weight. We obtain \(\sum_{B:\,r_B(d,L)>0,\,m_B\ge13}m_B\ll M^\eta n\).
* **Across all labels.** Write \(W_B=\sum_{d,L}r_B(d,L)\). Fix a marked actual \(x\in B\) and one other actual endpoint \(z\) in a specified other role; they have distinct magnitudes. The third cell is determined by \(q,\) orientations and \(x,z\), and has size at most \(m_B\) by the maximal-cell choice on every counted triple. Thus \(W_B/m_B\) is at most the number of these distinct actual pairs \((x,z)\) with \(q\mid x^2-z^2\). Across all marks, a fixed distinct pair gives divisor-many \(q\)'s and orientation/role choices, and determines the marked cell. Therefore \(\sum_B W_B/m_B\ll M^\eta n^2\).

The contribution of marks with \(m_B<13\) is \(O(M^\eta n^3)\) to the energy: choose two distinct actual roots, enumerate \(q\) from their nonzero squared difference, enumerate orientations, and the third actual cell has bounded size because all role-cells were at most \(m_B\). Total mass is \(O(M^\eta n^2)\), then use the \(O(M^\eta n)\) fixed-score bound from §1. For the larger marks, weighted Cauchy–Schwarz at each label and (4) give
\[
 \sum_{d,L}\left(\sum_Br_B(d,L)\right)^2
 \ll M^\eta n \sum_B \frac{\sum_{d,L}r_B(d,L)^2}{m_B}
 \ll M^\eta n\sum_B W_B/m_B \ll M^\eta n^3 .
\]
No disjointness or packing theorem for the composite moduli or their cells is used. This is a separable restriction on actual triples, so no comparison of the two triples' regular supports is required.

## 3. Mark the all-pair and critical cancellation supports

It remains to handle \(q^3\operatorname{rad}(d)<M\). Let \(q_{\mathrm{all}}\) be the square-free product of the cancellation primes outside the fixed bad-prime set which divide all three actual pair sums. Since these primes are odd, they divide all three actual roots, and therefore \(q_{\mathrm{all}}\mid L\). Let \(q_0\) be the square-free product of the remaining cancellation primes outside the fixed bad-prime set with \(F'(S)\equiv0\pmod p\). Such a prime divides exactly two actual pair sums and all three actual roots are \(\pm S\) modulo \(p\); hence all three derivatives \(F'(X),F'(Y),F'(Z)\) vanish modulo \(p\). Also \(q_0\mid\Delta_L\), because \(F(S)-L\equiv0\bmod p\) has a multiple reduction root there.

At a nonexceptional label, \(q_{\mathrm{all}}\mid L\) and \(q_0\mid\Delta_L\) imply that splitting by these two actual markers costs only \(M^{o(1)}\) by Cauchy–Schwarz. If
\[
 n_*=\#\{x\text{ actual magnitude}:q_{\mathrm{all}}\mid x,\ q_0\mid F'(x)\},
\]
then \(\sum_{q_{\mathrm{all}},q_0}n_*\ll M^\eta n\) by divisors of two nonzero integers for each actual \(x\). The derivative condition is unchanged by the slot sign. We use the radical pitch of §1 in the rest of the proof; no further lifting at a critical root is needed.

## 4. Actual coefficient mean: an exact shared root pays the off-diagonal

Use the original individual coefficients \(\mathbf e=(e_1,e_2,e_3)\) of the signed pair sums, so \(\prod e_i=d c^3\). By the preceding classifications,
\[
 c=q_0 q C_0,\qquad
 \text{all prime divisors of }C_0\text{ lie in }q_{\mathrm{all}}
 \text{ or the fixed bad-prime set}.
\]
For fixed \(q_{\mathrm{all}},q_0\), there are \(M^{o(1)}\) choices of \(C_0\), since its exponent at any prime is at most two. No normalization by a root gcd is required.

Now dyadically bracket \(\operatorname{rad}(d)\asymp M^\rho\) and \(q\asymp M^\gamma\). At fixed \(q_{\mathrm{all}},q_0\), the number \(J\) of possible ordered original coefficient allocations \(\mathbf e\) satisfies
\[
 J\ll M^\eta M^{\rho+\gamma}.
 \tag{5}
\]
Indeed the \(C_0\) choices are subpower; the number of cube-free \(d\) with \(\operatorname{rad}(d)\ll R\) is \(O(R\log(2R))\) by writing \(d=ab^2,\ ab\ll R\); the number of \(q\)'s in its dyadic range is \(O(M^\gamma)\); and the allocations of the integer \(dc^3\) into the three ordered factors cost a divisor bound. We do **not** need to choose the regular prime orientations when counting (5).

Let \(W\) be the total mass of actual ordered triples in this dyadic piece at fixed \(q_{\mathrm{all}},q_0\), across all levels and classes. For each actual first root \(X\) and each ordered coefficient allocation \(\mathbf e\), count its triples by \(r_{\mathbf e}(X)\), with every original restriction retained. We claim
\[
 \sum_{\mathbf e,X}r_{\mathbf e}(X)^2\ll M^\eta n_*^3 .
 \tag{6}
\]
The diagonal is at most \(n_*^3\). For an off-diagonal pair, the two true triples share this actual \(X\). One of the other roles differs; name it \(Y,Y'\), with \(Y-Y'\ne0\). Choose the actual \(Y,Y'\), at cost \(n_*^2\). Their pair sums \(X+Y\) and \(X+Y'\) have the **same individual coefficient** \(e\) in the auxiliary allocation count. Thus
\[
 e(t^3-t'^3)=Y-Y'\ne0.
\]
There are divisor-many \(e\)'s, and for each \(e\) a difference-of-cubes factorization gives divisor-many \(t,t'\). Hence the common root \(X\) is determined up to divisor-many choices. Choose the remaining first-triple actual endpoint \(Z\), costing \(n_*\), so the first triple and all of \(\mathbf e\) are now known. The partner's remaining root \(Z'\) has pair sums \(X+Z'\), \(Y'+Z'\) in two now-prescribed cube classes and of nonzero difference \(X-Y'\), since the partner's actual magnitudes are distinct. The uniform pure-cubic norm bound gives divisor-many such pairs: multiply a two-coefficient equation \(a u^3-b v^3=h\ne0\) by \(a^2\) to use the norm proof in [triple-pair-product-powerclass-cuts.md, §1](triple-pair-product-powerclass-cuts.md) (including the exact rational-cube factorization case). Each pair determines \(Z'\). This proves (6) for every off-diagonal pattern; there is no ambient complete-cube or surface estimate here.

Cauchy–Schwarz in the actual first root and coefficient allocation now gives
\[
 W\le (n_*J)^{1/2}
       \left(\sum_{\mathbf e,X}r_{\mathbf e}(X)^2\right)^{1/2}
 \ll M^\eta n_*^2\,M^{(\rho+\gamma)/2}.
 \tag{7}
\]
Equality of the three individual coefficients is used **only** in this auxiliary second moment. The original collision only requires equality of \(d\); its two sides can have different \(\mathbf e,q_{\mathrm{all}},q,q_0\).

## 5. Complete the weighted-six estimate

Continue to fix a dyadic \(\operatorname{rad}(d)\asymp M^\rho\), with \(0\le\rho\le1\). The complement of (3) has \(\gamma\le(1-\rho)/3+O(1/\log M)\). At each fixed \(q_{\mathrm{all}},q_0\), multiply the radical-stride fibre bound (2) by the actual mass bound (7):
\[
 \mathcal E_{q_{\mathrm{all}},q_0}
 \ll M^\eta n_*^2 M^{(1-\rho)/3+(\rho+\gamma)/2}
 =M^\eta n_*^2 M^{1/3+\rho/6+\gamma/2}
 \ll M^\eta n_*^2 M^{1/2}.
\]
Summing the labelwise Cauchy estimates from §3 and using \(\sum_{q_{\mathrm{all}},q_0}n_*^2\le(\sum_{q_{\mathrm{all}},q_0}n_*)^2\ll M^\eta n^2\) gives the second term of (1). Dyadic partitions cost only logarithms. Together with §2 and the exceptional pieces, this proves (1).

There is still no implication that an arbitrary large cubic eighth moment concentrates in the matched original cube-class stratum. The result removes that entire stratum at critical or higher density, for general fixed cubic \(P\), but does not force a relation between the original cube classes of two generic collision triples.

## 6. Bounded-degree comparisons of different original classes

Identify positive cube-free representatives with (mathbb Q^	imes/(mathbb Q^	imes)^3). If the actual ratio (d'/d) lies in a prescribed list of (J) group elements, each ratio acts as a permutation of the classes. Apply the same Young and Cauchy bound with one class index permuted to obtain
[
 O_{P,eta}igl(M^eta J(n^5+M^{1/2}n^4)igr).
]
Equivalently any graph of allowable class pairs of maximum in- and out-degree (J) has the same bound: apply Cauchy on its edges to the two sequences of (ell^2) norms, so that each squared norm occurs at most (J) times. This includes unequal classes, but the established fixed-anchor examples do not provide a subpower-degree graph covering the full problem.

If the actual signed ordinary sums occupy a fixed number of intervals each of length (O(H)), (1le Hll_P M), one may replace (M^{1/2}) in these estimates by (H^{1/2}). Recenter only the stride parameter in each interval; absolute heights stay polynomial in (M). In §2 use threshold (q^3operatorname{rad}(d)ge H), and in §5 use the side length (1+H/operatorname{rad}(d)). The product of the fibre factor and the coefficient factor there is at most
[
 (H/operatorname{rad}(d))^{1/3}(operatorname{rad}(d)q)^{1/2}
 ll H^{1/2}
 quad	ext{when }q^3operatorname{rad}(d)<H .
]
