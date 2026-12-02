# Actual B10 fan squareclass escape and large-gcd inverse

This starts on the **same true common-top, common-physical-hub moving rows** as the [ten-root return](support-moving-ten-root-return-and-polarization-dispersion.md), with its exact \(U\)-batch. It gives an unmodulated adaptive fan cut and an arithmetic-or-geometric inverse for many small switched-product class pairs. It does not give an unconditional bound for all hot B10 returns; the new structural alternatives must be paid on the original fan.

## 1. Every variable slot has a divisor-sized literal multiplicity

Keep the actual entire top \(a,b_1,b_2\), absolute hub \(h\), sign \(\varepsilon\), and shape \(k_i=b_i-a\). A moving row has five varying physical roots \(z,x_1,y_1,x_2,y_2\), with
\[
 c=\varepsilon(f(z)-f(h)),\qquad
 f(x_i)-f(y_i)=v_i=c+k_i .
\]
Work on individually genuine/private rows (including no repetition within the varying roots, and nonzero prescribed scores), in the integral affine depression of the fixed \(P\). As in the original fixed score argument, finitely many small-sign or noninjective physical roots may be removed if desired: they occur at most divisor-many times in each actual fan by the proof below.

Fix \(z\). Each lower score is known and lifts in \(M^{o(1)}\) ways. Fix instead \(x_i\) or \(y_i\). Its companion and \(z\) now have one exact two-root **sum or difference** of \(f\)-values prescribed. At nonzero score use the standard linear factor (\(u+v\) or \(u-v\)) and the quadratic cofactor \(u^2\mp uv+v^2+\kappa\). At zero difference the repeated-root line is forbidden by genuine row distinctness and the remaining quadratic gives \(O_P(1)\) possibilities. At zero sum the reflected line \(u+v=0\) only concerns \(O_P(1)\) underlying positive input roots (fixed affine depression), or the definite quadratic gives \(O_P(1)\) possibilities. Upon recovering \(z\), use the other exact lower score. The same argument works in every slot. Any attached genuine divisor-sized labels cost only \(M^{o(1)}\). Thus at fixed genuine top, \(h\) and orientation, each literal varying root value has at most \(M^{o(1)}\) rows in any one of its possible roles.

Consequently in a fan of \(F\) such actual rows, from any actual base row only \(M^{o(1)}\) other rows can reuse any one of its five physical roots. The prefix is already genuine. All but \(M^{o(1)}F\) ordered distinct pairs in the fan have the ten varying physical roots mutually private and distinct score rows, after the same fixed noninjective exceptions. If instead a separate extra pair qualification is imposed, the bound below is absolute, not a claim that this new pair qualification is dense.

## 2. Fully base-row-adaptive physical class escape

For any chosen head and tail slots \(r,s\), let \(X\) be the set of actual values at head slot \(r\) among these rows and \(Y\) the corresponding tail-slot \(s\) values. For fixed \(x\in X\), \(d_e(x)=\#\{y\in Y:\operatorname{sf}(x-y)=e\}\) for nonzero gaps. The same [literal squareclass wedge](support-actual-gap-squareclass-energy.md) gives
\[
 \sum_{x\in X,e} d_e(x)^2\ll M^{o(1)}(|X||Y|+|Y|^2)
 \ll M^{o(1)}F^2 .
\]
Indeed for two distinct actual tails \(y,y'\) factor \(y'-y=e(u^2-v^2)\) after choosing the signed divisor \(e\); for equal tails there are \(|X||Y|\). Distinct row endpoints that project to one value repeat only divisor-many times by §1.

Now the **full literal base row** \(j\) may supply any list \(\mathcal E_j\) of at most \(J\) signed squareclasses for the actual later gap \(x_{j,r}-x_{j',s}\). Cauchy first over its proposed class list and then over base rows gives
\[
 \#\{(j,j'):x_{j,r}\ne x_{j',s},\
                   \operatorname{sf}(x_{j,r}-x_{j',s})\in\mathcal E_j\}
 \ll M^{o(1)}\sqrt J\,F^{3/2}.                              \tag{1}
\]
No incoming relation degree or modular ratio is needed for (1). The two repeated-slot multiplicities cost only subpower factors. Thus for \(F\ge L=n^\lambda\), \(M\le n^C\), any \(J\le n^{\lambda-\xi}\), the deleted fraction in a full true fan is a fixed power small. Per-row Markov leaves \(1-o(1)\) of actual base rows with \(F(1-o(1))\) suitable true private counterparts. This applies to every finite list of slot choices simultaneously. For a prescribed narrower pair set with \(\ge FL_0\) pairs, the relative loss guaranteed by (1) is instead \(M^{o(1)}\sqrt{JF}/L_0\); one cannot use the dense denominator if the pair set is sparse. Likewise an arbitrarily concentrated arbitrary weight on individual rows does not inherit the raw Markov assertion.

For the B10 third literal chord use \(z-z'\). For either lower column **switch the pairing** inside its actual nonzero return level:
\[
 d=v_i-v_i'
  =\bigl(f(x_i)-f(x_i')\bigr)+\bigl(f(y_i')-f(y_i)\bigr).
\]
The two actual gaps in the switched block are \(x_i-x_i'\) and \(y_i'-y_i\). Thus their individual signed classes and the actual third chord class can all avoid adaptive short lists in the **same actual moving returns**. In particular outside \(F^{-\tau/2+o(1)}\) of the fan pairs, each can be required to have magnitude \(\ge F^{1-\tau}\), for any fixed \(0<\tau<1\). This does **not** imply a large product class by treating the two individual classes as independent.

There is also an exact cross-pair consistency identity using the *unswitched* block classes. For a moving row \(j\), put
\[
 Q_j=\operatorname{sf}(g_{b_1}g_{b_2}g_{v_{1,j}}g_{v_{2,j}}).
\]
This is the relative four-gap class of the top and lower blocks on the true horizontal score \(k_1-k_2\), or equivalently of the two top-versus-moving blocks on its own true \(u_j=a-c_j\). For any two moving rows with unswitched vertical classes \(D_1,D_2\), one has
\[
 \operatorname{sf}(D_1D_2)=\operatorname{sf}(Q_jQ_{j'}).
\]
The literal top factors occur twice and cancel as squares. This transfers a matching label between exact pairings, but a small \(Q_j\) menu at a fixed \(u_j\) has not been extracted from a fan with varying \(u_j\).

## 3. Small switched product class forces a true large-gcd carrier

In one actual lower column let \(P_j=(x_j,y_j)\) (here \(P_j\) denotes its point, not the original cubic). If both individual cross gaps have class magnitude \(\ge F^{1-\tau}\) but their switched product class \(D\) has \(|D|\le F^\theta\), then their shared squarefree content has size at least
\[
 F^{1-\tau-\theta/2}.
\]
This follows from \(|D|=|c_1c_2|/\gcd(|c_1|,|c_2|)^2\) for the signed squarefree representatives \(c_i\). In particular the **actual** \(q_{jj'}=\operatorname{rad}\gcd(|x_j-x_{j'}|,|y_j-y_{j'}|)\) is at least \(F^\eta\) for any fixed \(0<\eta\le1-\tau-\theta/2\). By the exact fan identity it divides \(f(z_j)-f(z_{j'})\). Neither gap is zero on the private branch.

Here is an all-height inverse for such actual flagged pairs. Fix constants \(\nu,\eta>0\) and \(F\ge M^\nu\); in the fan this follows from \(F\ge n^\lambda\), \(M\le n^C\). The list has integer points of height \(O_P(M)\), with any exactly repeated projected point of multiplicity \(M^{o(1)}\). Flagged pairs have \(q_{jj'}\ge F^\eta\) and distinct projected points. Choose \(0<\sigma<\eta/8\), \(0<\rho<\sigma/2\), and integers \(d,a,b\) with
\[
 k=a+b=\binom{d+2}{2},\quad |a-b|\le1,\quad
 \frac{\nu\eta}{2}ab>\frac{d(d+1)(d+2)}3.
\]
This exists because \(ab\asymp d^4\). Choose \(0<e<\rho/(4ab)\). If the flagged set has density \(\gg F^{-e}\), at least one of the following genuine subcarriers exists:

1. A squarefree \(r\in[F^{\eta/4},F^{\eta/4+\sigma}]\) has \(\gg F^{1-\eta/4-\sigma-e}\) actual rows in **one** common pair of residues \(x,y\bmod r\). In the actual fan, up to a further subpower loss, \(z\) can be in a single residue modulo the same \(r\).
2. An actual prime \(p>F^\sigma\) has \(>F^{1-\rho}\) actual rows in one common pair of residues \(x,y\bmod p\), also with \(z\) restricted to one residue up to bounded loss in the actual fan.
3. A nonzero rational polynomial \(Q(X,Y)\) of degree \(\le d\), with a choice of integral coefficients of height \(M^{O_d(1)}\), contains \(> F^{1-\rho}\) actual rows (boundary equality is immaterial). These real lower points belong to the genuine exact space-curve cut \(Q(x,y)=0,\ f(x)-f(y)-\varepsilon f(z)=C\), where \(C\) is the fixed fan constant. This projection is not a claim that the five physical variables form a line.

**Proof.** Divide \(q_{jj'}\) into the product of its primes \(\le F^\sigma\) and the product of its larger primes. One part is \(\ge F^{\eta/2}\). One of the two resulting flagged graphs has density \(\gg F^{-e}\).

In the small-prime case, take a divisor \(r\) of each actual small-prime product by multiplying primes until reaching \(F^{\eta/4}\). Overshoot is at most \(F^\sigma\). Pigeonhole at most \(O(F^{\eta/4+\sigma})\) possibilities to find one \(r\) with \(\gg F^{2-\eta/4-\sigma-e}\) marked pairs. The count of ordered pairs in matching residue cells is bounded by \(F\) times their maximum size; this proves alternative 1. For either arithmetic alternative the actual \(f(z)\) is then fixed modulo that squarefree modulus by the exact lower score equation. The monic cubic has at most three roots at each prime and hence at most \(3^{\omega(r)}=M^{o(1)}\) roots modulo \(r\) (at most three for one prime). No choice of a partner-dependent modulus has been counted as a free fixed modulus.

In the large-prime case suppose neither alternative 2 nor 3 holds. Independently draw \(a+b\) actual rows with replacement in two role groups. The chance every cross pair is marked in this large-prime graph is at least its density raised to \(ab\): condition on the first \(a\) rows, use Jensen for the \(b\) common-neighbor draws, and apply Jensen again to the degree of a single possible neighbor to lower its mean common-neighbor density. In particular this probability is \(\gg_k F^{-eab}\).

Except with \(O_k(F^{-1+o(1)})\) probability, all chosen rows give distinct projected points. For a pair of distinct points, only \(O_{\nu,\sigma}(1)\) primes \(>F^\sigma\) can divide both differences, since at least one difference is a fixed nonzero \(O_P(M)\) integer. At each relevant prime at most \(F^{1-\rho}\) rows share their residue by the failure of alternative 2. Thus with probability \(1-O_k(F^{-\rho+o(1)})\) no three chosen projected points are congruent at any of these primes. Independently of these tests, the determinant of the \(k\) rows of all monomials in \(x,y\) of degree \(\le d\) is nonzero with probability \(1-O_k(F^{-\rho})\): when the preceding rows are independent, choose any nonzero rational polynomial in their evaluation kernel. A next row in their span must be one of the \(\le F^{1-\rho}\) points on this polynomial. Hence positive probability remains for all cross marks, nonzero determinant, distinct points and no prime triple at once.

In that sample, for each prime \(p>F^\sigma\), congruent selected pairs are disjoint. Subtract one row from its partner in every such pair. The determinant is divisible by \(p\) to at least the number of actual marked cross pairs at \(p\). Multiplying over all primes gives an integer divisor at least \(F^{(\eta/2)ab}\). The absolute determinant is at most \(k!(C_PM)^{d(d+1)(d+2)/3}\), a contradiction by the choice of \(d\) and \(F\ge M^\nu\) for sufficiently large heights. This proves the inverse. In the curve case take a maximal evaluation-rank subset of the true rows on \(Q\); integral minors give the polynomial-height rational relation with the same vanishing on those rows. The exact extra cubic, monic up to sign in \(z\), has no surface component in common with \(Q(x,y)=0\) and their space-curve intersection has bounded degree.

The inverse supplies a testable same-fan arithmetic/geometry obstruction and a power-thin third alternative, not a count on either concentrated carrier. A wide arithmetic cell can genuinely occur from common dilation of a fan; paying it requires a physical rescaling/pruning argument, not simply the existence of a modulus. The curve degree is allowed to depend on the initial fixed power exponents. It cannot be identified with the previously paid affine-line case without another argument. The original B10 path loss \(n^{1+o(1)}U\,B_{10}/L\) remains valid after an actual dense-fan escape as above, with no assertion that either hard carrier produces enough surviving paths.

[Exact finite regression](../experiments/check_support_b10_fan_squareclass_inverse.js) checks literal slot recovery and the cross-pair class identities on the three-row marked fixture, and independently constructs a Chinese-remainder determinant with all pair-specific divisibility factors on actual integer coordinates. The latter regression tests the determinant arithmetic, not a constructed large B10 fan.

## 4. A separate width-conditioned application to the alternating hot graph

Use the actual canonical anchors on \(H'\) and the two physical bridge books from the [normalized alternating trace](support-normalized-two-book-private-alternating-cycles.md). For a genuine directed nonloop edge \(d\to d'\), the two anchors and its oriented bridge satisfy one exact six-root chord-score identity. Choose either both anchor chords or one anchor chord and the bridge; the third exact score is fixed. An arbitrary **global two-sided** squareclass relation of \(\ell^2\) operator norm \(J\) on that chosen pair of literal gaps therefore costs \(\ll M^{o(1)}Jn^3\) real edge tokens in either book: choose the two literal chords and use the remaining nonzero score divisor count, then use \(\sum_c B_c^2\ll M^{o(1)}n^3\). All unrelated edge vacancies and zero-score ghosts are handled as in the private trace, not added as good tokens. More precisely if \(h_c\) counts canonical anchors in class \(c\) and \(b_{i,c}\) counts the real bridge book's chords in class \(c\), the bounds for the two choices are \(M^{o(1)}J\|h\|_2^2\) and \(M^{o(1)}J\|h\|_2\|b_i\|_2\). Reversed orientations can be included by taking the union with the transposed relation and appropriate class signs.

After the same simultaneous Sinkhorn large-scale prune, write \(N\) for the retained anchor count and \(L_*^2=n^\beta/\Delta\) for the existing token weight cap. If
\[
 \epsilon_* = M^{o(1)}\,J n^{3+\beta}/(N\Delta)\le n^{-\eta_*},
\]
the total normalized mass of these globally bad edges is at most \(N\epsilon_*\). For each color discard rows with bad mass \(>\sqrt{\epsilon_*}\), losing at most \(N\sqrt{\epsilon_*}\) vertices. Use the **common principal restriction of the original PSD kernels**; do not discard edge entries and then claim the remainder is PSD. Its total row mass remains \(1-o(1)\) times its size, using the full row and column sub-stochasticity. Now every retained row has bad token weight at most \(\sqrt{\epsilon_*}\). The original prefix trace bound, with \(k>12/\eta_*\) in addition to its previous private-root thresholds, removes these bad tokens from the same genuine alternating closed cycles. For example this is available on \(N\ge n^{2-\xi}\) and \(\Delta\ge n^{1+\gamma}\) when \(\log_n J+\beta+\xi<\gamma\) by a fixed margin. It does **not** prove the absence of coherence in a short hot anchor set, does not treat a one-sided adaptive edge class menu, and does not assert that any numerical condition on the original fan supplies this wide-\(H\) regime.

## 5. Which curve branches can already be paid on the original paths?

For a given true lower column and fixed true top/hub, intersect \(Q(x,y)=0\) from §3 with its exact cubic \(f(x)-f(y)-\varepsilon f(z)=C\). The latter is monic up to sign in \(z\), so no irreducible vertical surface from the former is a common component. The geometric affine curve components have sum of degrees \(\le3d\), by projective Bézout (components entirely at infinity are irrelevant). Each distinct ternary lift has only divisor-many completing choices for the other lower column on this actual fan; no hidden infinite \((x,y)\)-fibre has been used. A geometric component not defined over \(\mathbb Q\) can contain only \(O_d(1)\) rational points unless Galois-stable: intersect with a distinct conjugate using a separating generic plane projection. Thus large true subcarriers may be taken to be defined over \(\mathbb Q\).

* Geometrically rational *with at least two* boundary places: the [height-free multi-pole count](height-free-multipole-rational-curve-count.md) applies uniformly to each bounded-degree projected space component, yielding \(M^{o(1)}\) true points even without presupplying coefficient or parametrization height. With finitely many components this cannot explain \(F^{1-\rho}\).
* Geometrically rational *with one* boundary place: delete all such rows globally **before** reextracting the same positive \(U\)-fan. Indeed the true ternary triple \((x_i,-y_i,-\varepsilon z)\) lies among the eight actual roots of the original equality
  \[
   a-c=b_i-v_i.
  \]
  Its signed ternary subtotal is exactly the constant \(C\). On the genuine eight-distinct branch the [all-level one-place triple-record cut](one-place-triple-surface-record-cut.md) therefore allows \(M^{o(1)}n^5\) of these parent eight-root records with any such ternary triple on a geometric degree-\(\le3d\) chart. Recover its remaining linked four-root block \(b_j-v_j=u\) at cost \(\le V_u<2U\), with original nonzero prime marks costing only subpower. Thus the absolute whole deletion is \(O(M^{o(1)}U n^5)\) in the original oriented link count; no new normalization, top choice, or hub multiplier has been introduced. This is negligible compared with the true \(U n^{5+\delta-o(1)}\) positive linked lower. If the source is already pruned of these paths, algebraic alternative 3 must have a positive-genus surviving component.
* For a degree-\(e\) surviving component, the [Paredes--Sasyk uniform integral affine curve bound, Theorem 1.9](https://arxiv.org/pdf/2101.12174), for \(K=\mathbb Q\), is \(O_e(M^{1/e}\log(2M))\) true integer points within this height box. It is a bound for a given integral affine curve over \(\mathbb Q\), not for an arbitrary union. Since \(F\ge M^\nu\), a component responsible for \(\gg F^{1-\rho-o(1)}\) genuine fan rows therefore requires \(1/e\ge\nu(1-\rho)\), up to arbitrarily small exponent slack and rounding; higher degree is paid even at positive genus.

The remaining thick geometric carrier is consequently **positive genus and small fixed degree**, but it is not bounded at the target scale by these inequalities. The arithmetic alternative also remains unless the **same actual** discovered modulus can be excluded or paid. Every prime with the original root-score injectivity on the retained source is automatically absent from the private pair's common gap divisor: if it divided either corresponding physical gap, two distinct original roots would have identical score residues. The new moduli need not be among those original native axes.

## 6. A fixed cubic, genuinely private raw fan in which all switched classes are small

The raw exact fan hypothesis by itself cannot make small switched-product classes sparse even on nonzero-center-norm returns. Here is an asymptotic literal integer family, not a modular model. Use \(f(X)=X^3\) and
\[
 z(s)=18s^4,\quad
 (x_1(s),y_1(s))=(2+18s^3,18s^4+6s),\quad
 (x_2(s),y_2(s))=(18s^6-3,18s^6+3).
\]
By direct expansion,
\[
 v_1(s)+z(s)^3=8,\qquad v_2(s)+z(s)^3=-54 ,
\]
where \(v_i=f(x_i)-f(y_i)\). The first is the negative-parameter specialization of [Mahler's identity, displayed by Browning--Wilsch, eq. (1.2)](https://arxiv.org/pdf/2407.16315) followed by a common scaling; the second follows from \((A-3)^3-(A+3)^3=-18A^2-54\) with \(A=18s^6\). In particular no existence claim about general sums of three cubes is being used.

Choose \(s_0=5\), \(z_0=11250\), and the single actual hub \(h=13500\). Let the actual top \(a\)-chord be \((10125,1125)\), so \(a=f(h)-f(z_0)\) by \(12^3-10^3=9^3-1^3\). Take \(b_1,b_2\) to be the literal two lower chords at \(s_0\). These seven fixed actual roots (six top endpoints and \(h\)) are pairwise distinct. The virtual \(z_0\) is not required in the source. On all varying rows take \(\varepsilon=-1\), so \(c(s)=f(h)-f(z(s))\). Then \(v_i(s)-c(s)\) are exactly the two fixed true shifts \(b_i-a\), and the common nonzero lower difference \(v_1(s)-v_2(s)=62\) is the corresponding true top difference.

Take all integer \(s\in[H,21H/20]\) for sufficiently large \(H\). All moving roots are positive and pairwise distinct across the entire fan: \(x_1\) is of order \(H^3\); \(z\) and \(y_1\) of order \(H^4\) with separation \(6s\) within one row and adjacent center spacing \(\gg H^3\); \(x_2,y_2\) have separation 6 within one row and center spacing \(\gg H^5\), around \(18H^6\). These bands are disjoint and separated from the fixed seven roots. The input has size \(5F+7=\Theta(H)\), height \(\Theta(H^6)\), and every two distinct rows are literally private. For every ordered such pair \((s,t)\), the two actual switched gaps in lower column 2 are \(18(s^6-t^6)\) and its negative, so \(D=-1\). Their signed cubic gap parts cancel; the remaining center norm is \(4d\ne0\) in the \(K\)-normalization. There are \(\Theta(F^2)\) such true ten-root returns, at levels \(d=f(z(t))-f(z(s))\) which are **not all fixed**. This refutes a uniform raw fan small-\(D\) sparsity assertion, not the targeted fixed-\(T\) hot codegree or the original scalar moment.

This example is **not** an admissible counterexample after the original marked injectivity cleanup or to §5. Its lower-2 true ternary triples are explicitly on the rational one-place curve given by the three displayed polynomials (their normalization has one infinity place). Also \(u=a-c(s)=18^3(s^{12}-s_0^{12})\). For any odd prime \(p\nmid18\) with \(p\mid u\), \(s^6\equiv s_0^6\) or \(-s_0^6\pmod p\), so the actual lower-2 endpoint residues coincide with the corresponding top ones or with their negatives in swapped order. The signed-score injectivity test for the original good vertical prime therefore fails at every such prime. No dyadic preorientation or B10 excess is claimed. The example tests precisely why the surviving alternatives, not arbitrary raw common-hub fans, must be used.

The regression also checks this family on literal multiple-scale samples, including its fixed top and every pair's real opposite gaps and nonzero norm; no external or synthetic congruence replacement is used.
