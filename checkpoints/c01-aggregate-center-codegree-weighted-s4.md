# C01 checkpoint — aggregate-center codegree gives a weighted S4 bound, but leaves an exact center-pencil term

**Status: PROVED weighted HBL insertion + sharpness obstruction. Scalar eighth remains OPEN.**

Input: notes/c01-two-independent-walk-states-aggregate-center-codegree.md proves that, off its explicit bounded-degree critical locus, two distinct independent physical outer/walk states have at most
\[
D=M^{o(1)}
\]
common physical centers.

This checkpoint inserts that theorem into the genuine reciprocal-row weights.

The conclusion is an exact weighted fourth-trace inequality. It also shows why the aggregate-center theorem alone cannot close the scalar residual: a rank-one center pencil survives even when every pair of outer states has common-center codegree one.

## 1. Abstract weighted center-incidence lemma

Let \(R\) be centers and \(X\) outer states. Let
\[
E\subseteq R\times X
\]
be an incidence relation such that for distinct \(x\ne y\),
\[
\boxed{|N(x)\cap N(y)|\le D.}
\tag{1}
\]

Give centers weights \(c_r\ge0\) and outer states weights \(v_x\ge0\). Allow arbitrary unit phases \(|\eta_{r,x}|\le1\), and define
\[
A(r,x)=1_E(r,x)\sqrt{c_rv_x}\,\eta_{r,x}.
\tag{2}
\]

Then
\[
\boxed{
\|A\|_{S_4}^4
\le
\sum_x v_x^2
\left(\sum_{r\sim x}c_r\right)^2
+
D\sum_r c_r^2
\left(\sum_{x\sim r}v_x\right)^2.
}
\tag{3}
\]

### Proof

Expand by columns:
\[
\|A\|_{S_4}^4
=
\sum_{x,y}
\left|
\sum_r A(r,x)\overline{A(r,y)}
\right|^2.
\tag{4}
\]

For \(x=y\), the contribution is exactly
\[
\sum_x
v_x^2
\left(\sum_{r\sim x}c_r\right)^2.
\tag{5}
\]

For \(x\ne y\), Cauchy on the common-center set gives
\[
\left|
\sum_{r\in N(x)\cap N(y)}
c_r\eta_{r,x}\overline{\eta_{r,y}}
\right|^2
\le
D
\sum_{r\in N(x)\cap N(y)}c_r^2.
\tag{6}
\]
Multiplying by \(v_xv_y\), summing \(x\ne y\), and exchanging sums gives
\[
\le
D
\sum_r c_r^2
\left(\sum_{x\sim r}v_x\right)^2.
\tag{7}
\]
This proves (3).

No maximum center degree or maximum outer degree appears.

## 2. Apply to the physical two-port walk incidence

At one fixed live exact level put
\[
m_q=\frac1{N_{g(q)}}.
\]
For a center record \(r\), use
\[
c_r=m_r^2.
\tag{8}
\]

An outer two-port state contains records
\[
x=(s,u,\text{boundary / code / walk-label decorations}),
\]
and receives
\[
v_x=m_sm_u.
\tag{9}
\]

Then
\[
c_rv_x
=
m_r^2m_sm_u
\tag{10}
\]
is exactly the positive two-port walk weight.

Thus the matrix entry in (2) is the square root of the genuine walk atom; all physical voltage/character factors may be put in \(\eta\).

On the generic aggregate-center branch, C01's Jacobian theorem supplies
\[
D=M^{o(1)}.
\tag{11}
\]

## 3. The column-diagonal term is controlled by the covariance-edge L2 energy

For a record \(s\), write
\[
j_s
=
\sum_{r:(r,s)\in E_t}m_r^2.
\tag{12}
\]
Then
\[
K_t
=
\sum_s m_s^2j_s
=
\sum_{(r,s)\in E_t}m_r^2m_s^2.
\tag{13}
\]

Fix one outer pair \(x=(s,u,\ldots)\). Every compatible center is joined by genuine covariance edges to both \(s\) and \(u\). Hence
\[
\sum_{r\sim x}m_r^2
\le
\min(j_s,j_u).
\tag{14}
\]

Therefore the first term of (3) is at most
\[
\begin{aligned}
\sum_x
m_s^2m_u^2
\min(j_s,j_u)^2
&\le
\sum_{s,u}m_s^2m_u^2j_sj_u\\
&=
\boxed{K_t^2}.
\end{aligned}
\tag{15}
\]

All port/code/support restrictions only delete outer states.

## 4. The off-diagonal term is exactly a center-square walk load

For one center define its retained outer-state mass
\[
L_r
=
\sum_{x\sim r}v_x
=
\sum_{x\sim r}m_sm_u.
\tag{16}
\]
Its total positive walk mass is
\[
P_r=m_r^2L_r.
\tag{17}
\]
Hence the second term of (3) is
\[
D\sum_r m_r^4L_r^2
=
\boxed{
D\sum_r P_r^2.
}
\tag{18}
\]

Consequently
\[
\boxed{
\|A\|_{S_4}^4
\le
K_t^2
+
M^{o(1)}
\sum_rP_r^2
}
\tag{19}
\]
on the generic center-codegree locus.

Since
\[
P=\sum_rP_r,
\]
one always has the weaker
\[
\boxed{
\|A\|_{S_4}^4
\le
K_t^2+M^{o(1)}P^2.
}
\tag{20}
\]

Thus the aggregate-center common-neighbor theorem removes outer-state pair multiplicity completely; the sole surviving positive obstruction is concentration of the actual walk mass on a small set of centers.

## 5. Sharpness: codegree one does not control a center pencil

Take one center \(r_*\), any number of outer states \(x\), and let every outer state be incident only to \(r_*\). Then for distinct \(x,y\),
\[
|N(x)\cap N(y)|=1.
\]
So (1) holds with the strongest possible nonzero codegree
\[
D=1.
\]

But \(A\) has one nonzero row. Therefore it is rank one and
\[
\|A\|_{S_4}^4
=
\left(
c_{r_*}\sum_xv_x
\right)^2
=
P_{r_*}^2.
\tag{21}
\]

The second term of (3) is exactly the same quantity.

Hence no theorem based only on pairwise outer-state common-center codegree can improve the center-square term in (19).

This is the weighted physical version of the simultaneous center-pencil obstruction identified independently in C04/C08.

## 6. Consequence for the current frontier

C01's two-independent-walk Jacobian theorem has therefore done all the work that a pairwise center codegree can do.

The remaining generic HBL task is now sharply typed:
\[
\boxed{
\text{control }
C_{\rm ctr}:=\sum_rP_r^2
\text{ relative to }P^2
\text{ or }K_t^2.
}
\tag{22}
\]

A successful next input must be vertex-attached to the center, e.g.

- a normalized-row / cofactor coordinate whose fixed bucket has small genuine mass;
- an edge-\(L^2\) theorem which forces a large \(P_r\) to raise \(K_t\);
- or a same-frequency physical phase which disperses one center's outer walk measure before positivity.

Another outer-state fibre or another pairwise KST estimate cannot help: the one-center model (21) already saturates them.

The critical Jacobian locus from the aggregate-center theorem remains a separate bounded-degree exceptional branch; (19) applies to the generic relation after deleting that locus.

No global STATUS.md or HANDOFF.md edit is made.
