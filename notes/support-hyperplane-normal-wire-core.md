# Adaptive hyperplane normals: a true wire core and an integer-score incidence price

**Unrestricted cubic eighth moment OPEN.** The method pays a power-excess hyperplane substock at the thresholds below **if its actual normal directions lie on a fixed bounded-degree projective locus**. It does not supply that locus. Its more general output is an explicit restriction on a core of genuine one-coordinate moves, with no residue probes and with the original opposite row measure unchanged.

Let \(A\) be the genuine signed raw dictionary of size \(O(n)\), with the usual injective cubic-score trim, \(f(x)=x^3+\kappa x\), \(M\le n^{C_0}\), and \(L=M^{o(1)}\). For a true row \(R=(x_1,\dots,x_4)\), let \(C=\sum_i f(x_i)\); denote the full true count by \(m_C\) and \(T=\sum_Cm_C^2\ge n^{5+\delta}\). Suppose a positive substock of original size \(W=\sum_C m_C\sum_{R\text{ selected at }C} w_R\ge Tn^{-o(1)}\), \(0<w_R\le1\), is assigned to at most \(J=n^{o(1)}\) actual rational affine hyperplanes per \(C\). Write the actual hyperplane equation as \(a\cdot R=b\), after fixing one projective normalization for each distinct full signed direction \(a\). There is no assumed height bound on the directions. The moment and divisor assertions below concern actual integral roots and actual cubic levels.

We use the usual already-payable exceptions: actual signed cancelling pairs, true \(C=0\), and the fixed-head exceptions where the anchored ternary surface has a rational affine line. On the retained stock, each actual head \(x_i\) leaves a genuine ternary level \(K=C-f(x_i)\) such that a line through two distinct true triples of that level contains at most three true triples. This is the same [rank-one Picard exception and payment](https://github.com/Su-long-ai/math/blob/5af71c47440395027dba16c27e0eb16746d5822c/notes/support-ternary-one-pole-and-nonpure-picard.md#2-a-nonpure-rank-one-criterion-with-a-globally-paid-exception) and the same signed convention used in the [anchored hyperplane fan argument](https://github.com/Su-long-ai/math/blob/7f3f704004473587efa90459db98259f91968351/notes/support-hyperplane-anchored-true-fans.md).

## 1. A dynamic core on the same weighted original rows

Choose one intercept per \((C,a)\), losing at most \(J\) in mass, and keep a dyad \(m_C\asymp m\), \(m\ge n^{1+\delta-o(1)}\), with \(N\) genuine \(C\)'s and \(Nm^2\ll T\). Discard groups \((C,a)\) of weighted size below \(m n^{-o(1)}\), choosing the small-power losses successively with strict margins against the retained \(W/T\). Indeed there are at most \(J\) groups per \(C\), so a cutoff \(\mu_0\) costs at most \(J N m\mu_0\). Dyadically restrict the initial group mass to \(\asymp\mu\ge m n^{-o(1)}\). Denote by \(\mu'=\mu n^{-o(1)}\) the slightly smaller group floor in the peeling below. With fixed-power margins in any application, all the \(n^{o(1)}\)'s here can be replaced by sufficiently small fixed powers, chosen before the eliminations.

For one physical head \(i\), iteratively delete a live row if the total live weight for its **exact ordered complementary triple \(P\) and its own full direction \(a\)** is less than \(d\). Also delete any whole \((C,a)\) group whose live mass is less than \(\mu'\). The latter deletions cost at most \(O(m\mu')\) times the number of initial groups, hence \(O(\mu'/\mu)\) of the original selected true weight. The procedure terminates in a core, or erases all rows.

The complete set of rows ever deleted for the wire reason has total weight at most \(d\) in each \((P,a)\): at its first such deletion all the later such rows are still live. This is the key to estimating *dynamic* losses, rather than using initially hot fans whose mates may later disappear. On this deleted stock use descriptors \(q=(C,x_i,H)\) at exact \(K=C-f(x_i)\) and the genuine triples \(P\) of that level. There are \(t_K\le O(Jn)\) descriptors, \(\sum_Kt_K\le O(JnN)\), and total true triple counts \(r_K\) satisfy \(\sum_Kr_K^2\le L n\sqrt T\). These are the actual anchoring and sixth/fourth Hölder bounds of the linked fan argument.

* **Curve of directions.** Suppose the actual \(a\)'s lie on a fixed irreducible projective curve \(V\) of degree \(D\), and the projection deleting coordinate \(i\) is nonconstant on \(V\). Two distinct true triples through a common descriptor require \(a\cdot(0,P-P')=0\), with the zero in slot \(i\). Unless the displayed plane contains \(V\), there are at most \(D\) compatible full directions, each of weighted codegree at most \(d\). The discarded differences (planes containing \(V\)) lie in a fixed vector subspace of dimension at most one: the projected normals span at least a two-dimensional vector space. For each triple there are at most two other true triples on that difference line, by the anchored no-line trim. These bad pairs and repeats cost \(O(b_q)\) when the descriptor's weight is \(b_q\). Weighted pair Cauchy therefore gives
  \[
    W_{\mathrm{wire\ deleted}}
       \ll L\left(\frac{JnT}{m}+(DdJ)^{1/2} nT^{3/4}\right).
  \]
  This is the [pair estimate](https://github.com/Su-long-ai/math/blob/7f3f704004473587efa90459db98259f91968351/notes/support-hyperplane-anchored-true-fans.md#2-weighted-price-of-the-cold-incidence-graph) applied to the **whole dynamically deleted stock**, using its newly bounded actual codegrees.
* **Surface of directions.** Suppose that each retained \(a\) lies on a fixed degree-\(D\) projective surface, and the coordinate fibre line \(\langle a,e_i\rangle\) is not contained in that surface. Three distinct noncollinear genuine triples through a common descriptor determine one true projected affine plane. Its direction constraints restrict \(a\) to a fibre line, giving at most \(D\) compatible full directions. For each such direction the weighted codegree is at most \(d\). Repeating the genuine triple estimate gives
  \[
    W_{\mathrm{wire\ deleted}}
       \ll L\left(\frac{JnT}{m}+(Dd)^{1/3}J^{2/3} n^{7/6}T^{3/4}\right).
  \]
  In this estimate the labelled points on a wholly contained fibre line would not be bounded. They are not used.

Consequently a subpower fraction of the original positive stock survives in the same core with genuine wire degree at least
\[
 d=n^{1/2+\delta/2-o(1)}\quad\text{(curve)},\qquad
 d=n^{1/4+3\delta/4-o(1)}\quad\text{(surface)}.
\]
Here and in the rejection thresholds, the notation permits an arbitrarily small fixed exponent loss. The formula comes from balancing the respective second term against the retained \(W\). In the core each occupied \((C,a)\) also has actual mass at least \(\mu'\ge n^{1+\delta-o(1)}\). No other head or primality mark has been imposed.

## 2. Real same-direction graph points pay a nonzero wire head

Fix any surviving \(a\) with \(a_i\ne0\). Let \(N_a>0\) be the number of occupied scores with that direction. Form the **real actual** point set \(\{(b_C,C)\}\), one intercept per \(C\) as in §1. For each actual complementary triple \(P\) appearing on any core row define \(K=\sum_{j\ne i}f(P_j)\) and \(B=\sum_{j\ne i}a_jP_j\). At every original incidence,
\[
        C=f((b_C-B)/a_i)+K.                                        \tag{1}
\]
Let \(r_\gamma\) be the number of these actual distinct \(P\)'s giving the same curve \(\gamma\) in (1).

For two distinct curves the equality is quadratic in \(b_C\) if \(B\ne B'\), and impossible if \(B=B'\) but \(K\ne K'\). For two distinct observation points with different \(b_C\) one recovers \(B\) from a nonzero quadratic, then gets \(K\); if the two \(b_C\)'s are equal, no curve through one passes through the other. They cannot have both coordinates equal. Thus these curves have two degrees of freedom with bounded intersection and multiplicity. The [Pach–Sharir plane curve incidence theorem](https://doi.org/10.1017/S0963548397003192), or its elementary crossing proof in this 2-degrees-of-freedom case, gives at most \(O(N_a^2/k^3+N_a/k)\) curves with at least \(k\) actual graph incidences, for \(k\) larger than a fixed constant. It applies to each underlying **distinct curve once**, not to the \(r_\gamma\)-weighted repeated profiles. Incidences in the next paragraph include only observations from a true core row with some \(P\) giving \(\gamma\). Every \(\gamma\) has at least \(d\) such observations (take one of its actual \(P\)'s and its wire) and at most \(O(n)\) (each observation has a distinct actual \(x_i\), since \(C=f(x_i)+K\) and \(f\) is injective).

The genuine multiplicities obey
\[
              r_\gamma\ll Ln,\qquad \sum_\gamma r_\gamma^2\ll L n^3              \tag{2}
\]
as long as at least two complementary coefficients are nonzero. For the first, fix the other raw root and solve the specified linear and cubic sums in the two active slots: a cubic in one root is nonconstant except when the active coefficients are equal and the binary linear value zero. The latter identically zero binary score is the true opposite-root cancellation already deleted. For three nonzero complementary coefficients the second part is mixed Hölder on the genuine linear/cubic sixth moment, as in the linked fan note. If precisely two coefficients are nonzero, fix the active pair's linear value \(B\), and expand the square, leaving two singletons whose actual score difference is the difference of the two active-pair scores. The nonzero differences have \(L\) real completions and \(\sum_B\#\{(u,v):a_ju+a_kv=B\}^2\ll n^3\). For zero difference the singleton is read with multiplicity \(O(n)\) in total, and the active-pair joint linear/score energy is \(O(n^2)\) by the same cubic-on-line argument (even a single zero cancelled class contributes \(O(n^2)\)). This proves (2) uniformly in the rational coefficients.

For each dyadic degree \(k\ge d/2\) split the rich curves into at most \(O(N_a^2/k^3)\) curves and at most \(O(N_a/k)\) others, according to the two terms of the **unweighted** incidence bound. Rounding is harmless since \(k\le N_a\). On the first use Cauchy and (2), and on the second the pointwise multiplicity:
\[
     \sum_{\gamma:\deg_{\rm true}(\gamma)\asymp k} r_\gamma\deg_{\rm true}(\gamma)
      \ll L\left(\frac{n^{3/2}N_a}{\sqrt k}+n N_a\right).
\]
A curve observation reads the actual head; for each of its at most \(r_\gamma\) complementary triples there is only one ordered physical row. Thus summing dyads bounds the true original row mass on this fixed \(a\), which is at least \(\mu' N_a\). This gives
\[
              \mu'\ll L\left(n^{3/2}/\sqrt d+n\right).
\]
In particular, \(\mu'\gg Ln\) forces \(\mu'^2 d\ll Ln^3\), a restriction using just **one** genuine head in the same core.

For a fixed curve of directions this contradicts \(\delta>1/5\); for a fixed surface at an eligible nonzero head it contradicts \(\delta>3/11\). These thresholds come from \(m\ge n^{1+\delta-o(1)}\) and the exact \(d\)-floors in §1, not by comparing to a separate score-product. Any direction of support at most two can be paid directly by exposing one active raw, reading the other by the plane, and solving the nonzero complementary binary score by divisors. In support one, the plane fixes one head outright. The genuine cancelling/zero complements were already paid.

## 3. Which fixed loci qualify, and the coordinate-plane exception

For an irreducible curve with generic support at least three, an eligible head exists: a constant projection off \(i\) would force the whole curve to be a line through \(e_i\). It cannot be such a line for two distinct active indices, except a two-coordinate line which has already been paid. Discard the boundedly many zero-coordinate directions of the chosen active head or handle them by their fixed-direction \(Ln^5\) estimate. Components and zero-dimensional normal menus of bounded degree cost only fixed constants. All projection arguments are in the exact projective space of true normals.

If an irreducible surface is defined by \(F(a)=0\) and is not a coordinate plane, choose a coordinate \(i\) on which \(F\) actually depends. Generically \(a_i\ne0\), and the locus whose full fibre line lies on the surface is proper: it is contained in \(\partial_iF=0\) on \(F=0\), since characteristic zero and degree exclude \(F\mid\partial_iF\). This exceptional locus has dimension at most one and bounded degree, so the preceding curve argument applies to its actual normal directions. This is a genuine geometric stratification, including ruled surfaces.

If the whole surface is the coordinate plane \(a_i=0\), use §1's triple peel at that head (the fibre line is not contained), but not the cubic graph in §2. The genuine wire from one row has at least \(d\) distinct scores, all with the same \(a\) **and the same intercept** \(b\). In this fixed \((a,b)\), let \(q_K\) count actual active triples of score \(K\). Then \(\sum_Kq_K\ll n^2\) by the nonzero linear constraint, and \(\sum_Kq_K^2\ll Ln^3\) by the fixed-normal linear/cubic sixth moment. On adding the genuinely free raw head, the score energy is at most
\[
                     L(\sum_Kq_K)^2+n\sum_Kq_K^2\ll Ln^4,
\]
by the true nonzero binary difference divisor estimate and the actual zero-difference diagonal. The \(d\) core scores each cost at least \(\mu'^2\), yielding \(\mu'^2d\ll Ln^4\), a contradiction for \(\delta>7/11\). This zero-head branch does **not** otherwise inherit the stronger incidence estimate.

No confinement of arbitrary normals to a fixed proper locus has been shown. The true wire and shifted-cubic graph obstruction does not pay the diffuse congruence phase or establish the unrestricted statement. [Regression](../experiments/check_hyperplane_normal_wire_core.py) checks genuinely different actual normals on one curve, true physical same-normal fibres, dynamic deletion order, and the exact translated cubic graph identities.
