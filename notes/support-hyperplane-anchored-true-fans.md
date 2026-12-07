# An original hyperplane excess forces repeated true anchored planes at every head

**Unrestricted cubic eighth moment OPEN.** This is a positive source inside the still-unpriced whole-hyperplane branch of the [all-degree two-planar-head cut](https://github.com/Su-long-ai/math/blob/46de722aaad2ef3d4dad5fd3f68c5f3e25b7db21/notes/support-two-planar-product-fermat-tensor.md). It does not force the full four-coordinate hyperplane normals to coincide, and does not pay the repeated plane fans.

Let \(f(z)=z^3+\kappa z\) be fixed and let \(A\) be the genuine signed raw dictionary of size \(O(n)\), on the already retained score-injective tail. Use \(L=M^{o(1)}\), polynomial raw height \(M\le n^{C_0}\), original true four-root score counts \(m_C\), and \(T=\sum_Cm_C^2\ge n^{5+\delta}\). Suppose a retained original unary substock lies on a menu of at most \(J\) actual rational hyperplanes at each true \(C\); every true original row belongs to an assigned hyperplane, with weight \(0\le w\le1\). The weighted size of the substock is measured with the **same opposite original \(m_C\)**. This is not a change to an ambient hyperplane incidence measure.

Fix a sufficiently small margin \(\eta>0\) and assume \(J\le n^\eta\). Dyadically restrict \(m_C\asymp m\), with \(N\) actual scores in that dyad. The comparison is \(m^2N\ll T\); usually this dyad can be chosen to retain a subpower fraction of a given positive hyperplane stock. The thin levels \(m_C<n^{1+\delta-\eta}\) have total original weight \(O(n^{5+\delta-\eta})\) from \(\sum_Cm_C\ll n^4\), so use \(m\ge n^{1+\delta-\eta}\). Boundedly many dyads only cost a polylog factor. The ordinary Picard/line exceptions and nonprivate roots are paid as before at \(Ln^5\). After fixing an actual head \(x\), the exact other three signed roots have score \(K=C-f(x)\). On the retained anchored levels no rational affine line lies on this true ternary cubic, by the [rank-one Picard test and its paid exceptions](https://github.com/Su-long-ai/math/blob/5af71c47440395027dba16c27e0eb16746d5822c/notes/support-ternary-one-pole-and-nonpure-picard.md#2-a-nonpure-rank-one-criterion-with-a-globally-paid-exception): a line would have degree one rather than a multiple of three. Since the line through two true rational triples is rational, at most three true points can be collinear. A whole hyperplane having zero coefficients on all three complementary slots instead fixes the head; it costs \(Ln\) per surface and is excluded.

## 1. Retain the genuine old levels and opposite weights

For each exact \(K\), consider the true triples \(P\) of score \(K\), whose number is \(r_K\). On the other side take all actual descriptions
\[
                              q=(C,x,\text{assigned hyperplane}),
                              \qquad C=K+f(x),
\]
in the dyad. Each \(q\) supplies a literal affine plane in the three remaining coordinates. Put \(w(q,P)\) equal to its original unary-row weight when that actual row belongs to the assigned hyperplane, zero otherwise. In particular there is no need to count a geometric point of a line unless it was an original integer root. Several \(q\)'s may give the same plane; they are **not** identified. Let \(t_K\) be the number of descriptions. Then
\[
  t_K\ll Jn,\qquad \sum_K t_K\ll JnN,\qquad
  \sum_K r_K^2\le L n\sqrt T .
\]
The first bound uses a true head \(x\) and the exact displayed \(C\); the second counts each \((C,x,\text{hyperplane})\) once. The last is \(\int |S_A|^6\le (\int |S_A|^4\,\int|S_A|^8)^{1/2}\), with the nonzero binary divisor fourth bound. The signs of the ternary slots do not change its sixth-moment norm. If a symmetrized signed extension of the original physical alphabet is used, these bounds follow up to fixed constants by Minkowski and the same divisor estimate.

For three distinct noncollinear triples \(P_1,P_2,P_3\) at the same exact \(K\), define the actual weighted common-plane codegree
\[
                  D_K(P_1,P_2,P_3)=\sum_q \prod_{i=1}^3 w(q,P_i).
\]
It counts only original rows, with their own head \(x\) and whole assigned hyperplane. A term is positive only if the three true records exist; their three noncollinear triples determine the **same exact plane** in the complementary coordinates. If \(D_K>B\), the fan includes \(>B/J\) distinct true scores \(C\), hence distinct physical heads \(x\) since \(f\) is injective. A description \(q\) is used with its own fourth root and not counted once per factor probe. A weighted pair codegree \(\sum_q w(q,P_1)w(q,P_2)\) is defined in the same way; it fixes a true line in the complementary three coordinates, not necessarily a plane.

Delete **only for the estimate** all incidence edges participating in some triple of codegree \(>B\) (with positive weights on the three constituent edges). In the remaining graph any triple codegree is at most \(B\), since a formerly high triple has no surviving common plane term. Thus every bound on this cold graph is a lower bound for the actual weight covered by hot true fans, on the original stock and before adding any prime.

## 2. Weighted price of the cold incidence graph

For a row of the incidence matrix with actual plane descriptor \(q\), let \(b_q=\sum_P w(q,P)\). The weighted triples with a repeat have total \(O(b_q^2)\), and the collinear distinct triples also cost \(O(b_q^2)\): each oriented first two true points contributes at most one more actual point on its line, with weight at most one. Thus when \(b_q\) exceeds a fixed constant its weighted noncollinear triples have mass \(\gg b_q^3\). Counting them by the true anchored triples shows that on the cold stock
\[
       I_K=\sum_q b_q\ \ll\ t_K+B^{1/3}r_K\,t_K^{2/3}.
\]
This uses no accidental assertion that a line through two points uniquely determines a plane. By Cauchy and the \(t_K\) caps,
\[
 \sum_K I_K\ \ll\ J n N+
      B^{1/3}(Jn)^{2/3}N^{1/2}\Big(\sum_K r_K^2\Big)^{1/2}.
\]
Multiplying by \(m\), the actual original opposite weight on this dyad, gives
\[
     W^{(3)}_{\mathrm{cold}}\ll
       L\left(\frac{JnT}{m}+B^{1/3}J^{2/3} n^{7/6}T^{3/4}\right).    \tag{1}
\]
In the pair version, the same proof with weighted distinct pairs gives \(I_K\ll t_K+B^{1/2}r_Kt_K^{1/2}\), hence
\[
     W^{(2)}_{\mathrm{cold}}\ll
       L\left(\frac{JnT}{m}+B^{1/2}J^{1/2} n\,T^{3/4}\right).       \tag{2}
\]

For instance choose fixed \(\epsilon>0\) small relative to \(\delta\), then \(\eta\ll\epsilon\). Equation (1) with \(B=n^{1/4+3\delta/4-\epsilon}\) is \(T n^{-c\epsilon}\): the second term uses \(T^{-1/4}\le n^{-5/4-\delta/4}\). Equation (2) with \(B=n^{1/2+\delta/2-\epsilon}\) has the same property. Thus on any positive or subpower-sized true hyperplane substock, apart from a power-small loss, **each retained actual row at each of its four physical heads participates in a genuinely repeated exact plane fan** of the indicated triple-codegree size, and a repeated true line fan at the pair scale. Apply the argument separately to the original substock for each head, then union the at most eight cold tails; there is no resampling order or transfer of an independent projection. Fan mates themselves need not all lie in that final intersection; their original weighted codegree certificates stay valid.

## 3. Two limited successors, not a global price

If the projected ternary normal \(v\) is fixed on one head across arbitrary \(C\)'s, write the head fibre equation as \(v(P)=a_Cx+b_C\). Let \(R_v(K,s)\) count actual triples with cubic score \(K\) and true linear value \(s\). Averaging over the same actual \(x\) and reindexing \(K=C-f(x)\) gives
\[
 \sum_C\Big(\sum_xR_v(C-f(x),a_Cx+b_C)\Big)^2
                       \ \ll\ n^2\sum_{K,s}R_v(K,s)^2\ \ll L n^5
\]
when the three coefficients of \(v\) are nonzero. The second bound follows by mixed Hölder over the common linear and cubic Fourier variables, using the true integer \((\text{sum},f\text{-sum})\) sixth moments: the nonzero product of the three pair sums gives a divisor-sized fibre once the two totals are known. The usual zero-pair/cancelling part is bounded at the same sixth scale. This allows arbitrary *other* slopes/intercepts per exact \(C\), but summing arbitrary projected normals incurs a real menu cost. The previous bound did not remove that cost.

Two supplied true plane-fan labels at different heads, with anchored levels \(K,K'\), intersect in at most \(L\) possible original \(C\)'s when \(K\ne K'\): expose neither unknown root, and read them by \(f(x)-f(y)=K'-K\), a nonzero binary divisor fibre. The zero shift cannot arise on one true private row with distinct heads. Accompanying carrier menus retain their actual multiplicity. This is a real compatibility restriction, but it does not say that the large families of labels have low entropy, or that independently selected fans can be substituted for the same original row. The complete fifth-scale price for adaptive whole hyperplanes remains open.

[Exact weighted fixture](../experiments/check_hyperplane_anchored_true_fans.py) checks repeated planes at nine distinct true score shifts, their common noncollinear triples, and the preservation of the cold-codegree interpretation; it is not a power-excess construction.
