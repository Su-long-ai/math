# C02 checkpoint 07 — pair-state reformulation and an abstract projection no-go

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact reformulation + abstract obstruction. Scalar eighth remains open.

This checkpoint identifies exactly what information is still missing from the
TAIL route.  The scalar four-sum problem is the additive energy of a planar
pair-state set projected to one coordinate.  The physical pair-state map has
bounded fibres.  However, bounded fibres, tiny planar additive energy, and
even unit nonzero vector-difference multiplicity do **not** imply the desired
projected-energy tail.  A parabola graph gives a sharp abstract countermodel.

Therefore the next C02 step must use the special **Cartesian cubic origin**
of the pair-state set, not only generic projection/additive-energy facts.

## 1. Physical pair-state coordinates have bounded multiplicity

Let
\[
P(x)=Ax^3+Bx^2+Cx+D,\qquad A\ne0,
\]
and for an ordered physical pair \(U=(a,b)\in A_0^2\) define
\[
S(U)=a+b,\qquad T(U)=P(a)+P(b).
\]
Put \(R=ab\).  Since
\[
a^3+b^3=S^3-3RS,\qquad
a^2+b^2=S^2-2R,
\]
we have
\[
\boxed{
T
=
AS^3+BS^2+CS+2D-(3AS+2B)R.
}
\tag{1}
\]

If
\[
3AS+2B\ne0,
\]
the pair state \((S,T)\) determines \(R=ab\), hence determines the unordered
pair \(\{a,b\}\) as the roots of
\[
z^2-Sz+R=0.
\]
Thus it has at most two ordered physical lifts.

If
\[
3AS+2B=0,
\]
then
\[
S=-\frac{2B}{3A}
\]
is a fixed constant depending only on \(P\).  On the positive integer domain
there are only \(O_P(1)\) ordered pairs with this fixed sum.

Consequently, uniformly in every attained state,
\[
\boxed{
\mu(S,T)
:=
\#\{(a,b)\in A_0^2:(S(U),T(U))=(S,T)\}
=O_P(1).
}
\tag{2}
\]

In particular the physical pair-state image
\[
X_P(A_0)
=
\{(S(U),T(U)):U\in A_0^2\}
\]
has
\[
|X_P(A_0)|\asymp_P n^2.
\tag{3}
\]

This is stronger than the binary cubic two-sum bound when both coordinates
are retained.

## 2. Exact convolution form of the scalar fibre

Regard \(\mu\) as a bounded integer weight on \(\mathbb Z^2\).
For an exact scalar four-sum \(w\) and exact ordinary four-root sum \(s\),
\[
\boxed{
q_w(s)
=
(\mu*\mu)(s,w).
}
\tag{4}
\]

Indeed a four-root endpoint is exactly an ordered pair of ordered pair states,
and the two coordinates add.

Therefore
\[
F_w
=
\sum_s(\mu*\mu)(s,w),
\tag{5}
\]
\[
D_w
=
\sum_s(\mu*\mu)(s,w)^2,
\tag{6}
\]
and
\[
m_{\rm eff}(w)=\frac{F_w^2}{D_w}.
\tag{7}
\]

The full two-dimensional diagonal is
\[
\boxed{
\sum_wD_w
=
\|\mu*\mu\|_2^2
=
E^+(\mu),
}
\tag{8}
\]
the weighted additive energy of the planar pair-state set.

The scalar eighth moment is the additive energy after projection to the
\(T\)-coordinate:
\[
\boxed{
E_8^{\rm scalar}
=
\sum_wF_w^2.
}
\tag{9}
\]

Thus C02 is literally a projection-energy problem for the special planar set
\(X_P(A_0)\).

## 3. A generic planar theorem cannot prove TAIL

Let \(N\) be large and consider the abstract planar set
\[
X_N
=
\{(j^2,j):1\le j\le N\}
\subset\mathbb Z^2
\tag{10}
\]
with unit weights.

Its projection to the second coordinate is the interval
\[
\{1,\dots,N\}.
\]

### Planar additive energy is minimal

If
\[
j_1+j_2=j_3+j_4
\]
and
\[
j_1^2+j_2^2=j_3^2+j_4^2,
\]
then the two pairs have the same sum and product, hence
\[
\{j_1,j_2\}=\{j_3,j_4\}.
\]
Therefore
\[
\boxed{
E^+(X_N)=2N^2-N.
}
\tag{11}
\]

This is far smaller than the Lai--Wu allowance at the physical scaling
\(N=n^2\).

### Every nonzero exact vector difference has multiplicity at most one

Suppose
\[
(j'^2-j^2,\ j'-j)=(u,v),
\qquad v\ne0.
\]
Then \(j'=j+v\) and
\[
u=2vj+v^2
\]
determines \(j\) uniquely.  Hence
\[
\boxed{
r_{X_N-X_N}(u,v)\le1
\quad\text{for every nonzero vector }(u,v).
}
\tag{12}
\]

So even perfect fixed-vector codegree does not help.

## 4. But the projected scalar energy is maximal

For a scalar sum \(w\), let
\[
F_w
=
\#\{(j_1,j_2)\in[N]^2:j_1+j_2=w\}.
\]
For central \(w\),
\[
F_w\asymp N.
\tag{13}
\]

For fixed \(w\), the first coordinate
\[
s=j_1^2+j_2^2
\]
determines the unordered pair \(\{j_1,j_2\}\), because \(w\) and \(s\)
determine the product.  Thus every planar convolution cell has multiplicity
at most two:
\[
q_w(s)\le2.
\tag{14}
\]
Consequently
\[
D_w\asymp F_w,\qquad
m_{\rm eff}(w)\asymp F_w.
\tag{15}
\]

On a positive proportion of the \(N\) central scalar levels,
\[
m_{\rm eff}(w)\asymp N,\qquad D_w\asymp N.
\]
Hence for \(K\asymp N\),
\[
\boxed{
D(K)\asymp N^2.
}
\tag{16}
\]

The projected energy is
\[
\boxed{
\sum_wF_w^2\asymp N^3.
}
\tag{17}
\]

Now identify the physical pair-state size scale
\[
N=n^2.
\]
Then (16) becomes
\[
D(K)\asymp n^4
\qquad(K\asymp n^2),
\]
whereas the desired C02 tail would require
\[
\frac{n^{5+o(1)}}K
=
n^{3+o(1)}.
\tag{18}
\]

So the abstract parabola graph fails TAIL by a full factor \(n\), despite:

- pair-state multiplicity \(1\);
- planar additive energy only \(O(N^2)\);
- nonzero vector-difference multiplicity \(1\);
- every fixed projected fibre cell having multiplicity at most \(2\).

## 5. Consequence for the live proof strategy

The following information, even simultaneously, is insufficient to close C02:

1. bounded physical multiplicity of \((S,T)\);
2. the Lai--Wu two-dimensional additive-energy bound;
3. bounded fixed full-vector difference fibres;
4. large effective transverse support;
5. a generic graph/incidence theorem that sees only the planar state set.

A successful TAIL proof must use a property that the parabola model does not
have: the fact that
\[
X_P(A_0)
=
\{(a+b,\ P(a)+P(b)):a,b\in A_0\}
\tag{19}
\]
is the image of one common one-dimensional physical set under a symmetric
cubic pair map.

Equivalently, the next useful label has to retain enough of the underlying
roots \(a,b\) (or the pair gap / resultant / first-prime lift data) that the
Cartesian origin is visible.

This validates the current A02/B03/C04 direction and rules out spending more
work on an abstract projected-energy inequality that only uses
\((S,T)\)-support and its planar energy.

## 6. Highest-value successor

The aggregate checkpoint 06 forces
\[
n^{1+\delta-o(1)}
\]
bad scalar endpoint levels, each with a polynomial root-private clique.
Checkpoint 07 says that generic planar projection theory cannot pay them.

The next target should therefore be a **Cartesian pair-state rectangle
theorem**: expand a second moment of the bad-fibre loads in the original
pair variables
\[
(a,b;c,d),
\]
canonically attach the existing A02/B03 transition label to each physical
pair-state edge, and use C04's two-label \(K_{2,5}\)-free rigidity (or the
B01 lift-spread alternative) before forgetting the roots.

No scalar-eighth closure is claimed.
