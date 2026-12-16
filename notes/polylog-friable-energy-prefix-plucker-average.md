# The full Plücker debit averaged over two genuine cofactor words

16 December 2026 UTC. This improves the multiple-witness sector of
[large smooth prefixes](https://github.com/Su-long-ai/math/blob/92e644da0619b292a52ebb34ec926f788cc3ac28/notes/polylog-friable-energy-large-prefix-pencils.md).
The [earlier six-minor argument](polylog-friable-energy-repeated-cofactor-planes.md)
already gives the strict range \(s>15/16\) on a common positive
product dyad. The improvements here are a uniform treatment of
arbitrary short cofactor heights and projected contents, and a
fixed power gain including \(s=15/16\) and a neighborhood below.
This does **not** supply a second witness for a singleton normal.

Freeze \(y\le C(\log X)^{3/2}\), let \(T\) have fixed polynomial
size in \(X\), and write \(D=T^s,\ U=T^{1-s}\), with \(0<s<1\)
fixed. All positive coordinates are genuine \(y\)-smooth integers;
signs of the prefixes are fixed in advance. Count ordered triples
\(d,u,v\) of primitive integer four-vectors with
\[
 D\le |d_i|\le yD,\qquad 1\le u_i,v_i\le U,\qquad
 d\cdot u=d\cdot v=0,\qquad u\ne v.
\]
Write \(P(D,U)\) for this count. Primitivity here means just content
one for each vector, **not** pairwise coprimality. Then
\[
 P(D,U)\ll X^{o(1)}
 \begin{cases}
 D^{2/3}U^2,&D\ge U,\\
 D^{2/3}U^2+U^{8/3},&D<U .
 \end{cases}                                                   \tag{1}
\]
Moreover for \(D\ge U^{2+\epsilon}\), some \(\eta>0\) gives
\[
              P(D,U)\ll X^{o(1)}D^{2/3}U^{2-\eta}.             \tag{2}
\]
The saving is uniform over compact power ranges with the stated
margin. All the inequalities count actual integer solutions.

For primitive literal additive words \(x_i=|d_i|u_i\) with
\(x_1+x_2=x_3+x_4\), the two factors are automatically primitive.
Two distinct witnesses are independent by positivity and
primitivity. A prefix tuple with \(h\ge2\) primitive witnesses
contributes \(h\le h(h-1)\) words, so (1) bounds this population by
\(T^{2-4s/3+o(1)}\) at \(s\ge1/2\). The exponent is below \(3/4\)
for \(s>15/16\); (2) includes equality and a fixed neighborhood
below it. This is a bound for a specified sector, not for all words.

## 1. Exact projected index, including nonprimitive projections

Put \(C_i=(u_i,v_i)^\top\), \(\Delta_{ij}=\det(C_i,C_j)\), and
\[
 M=\max_{i<j}|\Delta_{ij}|,\qquad
 g=\gcd_{i<j}|\Delta_{ij}|,\qquad J=M/g.
\]
Here \(M>0\), \(1\le J\le U^2\). Choose \(i,j\) attaining \(M\)
and let \(k,l\) be the other columns. Write \(L\) for the integer
span of the four columns and \(L_{ij}\) for the span of the two
chosen columns. Their indices in \(\mathbb Z^2\) are \(g\) and
\(M\) by the determinant-divisor formula (Smith normal form).
Hence the projected pairs \((d_k,d_l)\) occupy the lattice
\[
 \Lambda=\ker\big((z,w)\longmapsto zC_k+wC_l\bmod L_{ij}
                           \ \text{in }L/L_{ij}\big)
\]
of index **exactly** \(J\), not the possibly smaller modulus of one
of the two elimination equations. Each pair has a unique integral
completion. Since \(J\mathbb Z^2\subset\Lambda\), the linear formulas
for \(Jd_i,Jd_j\) have integral coefficients in \(d_k,d_l\).
Thus \(t=\gcd(|d_k|,|d_l|)\) divides \(Jd_i,Jd_j,Jd_k,Jd_l\);
primitivity of \(d\) implies \(t\mid J\).

Fix this divisor at subpower cost. The pair divided by \(t\) is
primitive in the preimage \(\Lambda_t\) under multiplication by
\(t\), with index \(J_t\ge J/t^2\): the quotient by the image of
\(t\mathbb Z^2\) in \(\mathbb Z^2/\Lambda\) has order at most \(t^2\).
Apply the [primitive homogeneous lattice bound, §2](polylog-friable-energy-balanced-plane-height.md#2-a-uniform-true-cap-through-the-origin-even-at-bn)
at height \(N=yD/t\). If \(J_t>N^2\), positive pairs in the fixed
signs are collinear by their determinant and there is at most one.
At subpolynomial heights the same estimate with a subpower loss
is trivial. The resulting uniform count per pair of rows is
\[
 \ll X^{o(1)}\max\{1,(N^2/J_t)^{1/3}\}
 \ll X^{o(1)}\max\{1,(D^2/J)^{1/3}\}.                         \tag{3}
\]
To recall why the homogeneous bound works: remove the full parts
of both coordinates supported on primes of \(J_t\), with only
subpower many choices. If their product is \(f\), the preimage
index \(B\) divides \(J_t\) and is at least \(J_t/f\); the remaining
box has area \(A=N^2/f\). If \(B\) is bounded, use the smooth
cardinality estimate. Otherwise mark genuine smooth divisors of
the two remaining coordinates at thresholds with product
\(\max(1,4A/B)\) lying within the two side lengths, using the
whole coordinate if short. Overshoots by \(y\) are harmless.
These marks are units modulo \(B\), so the residual lattice
still has index \(B\), while the residual box has area at most
\(B/4\). Determinants vanish and primitive residual pairs in fixed
signs are unique. The marks have the required count. No affine
lattice estimate at high index is being assumed here.

## 2. Average over the actual exterior squares

We prove
\[
              \sum_{u,v} J^{-1/3}\ll X^{o(1)}U^2,             \tag{4}
\]
over the primitive independent rows of the theorem. The summand
1 in (3) is absorbed for \(D\ge U\), and otherwise costs at most
\(X^{o(1)}U^{8/3}\). Thus (4) suffices for (1).

Use dyads \(W\le U\) for the maximum entry of both rows, so each
entry is \(\le W\) and some is \(\ge W/2\). The entire range
\(W\le U^{1/2}\) is cheap by the crude eight-coordinate bound.
In the rest permute the rows and columns to put a largest entry
at \(u_1\), and choose the second column with \(\Delta_{12}\ne0\).
Write
\[
 m=\log_W M,\quad b=\log_W g,\quad r=m-b,\quad
 a=\log_W\gcd(u_1,v_1),\quad a_0=\min(a,b).
\]
Dyadic grouping of the positive sizes below changes the exponents
only by \(O(1/\log W)\). In particular \(0\le m\le2\),
\(0\le b\le m\), \(0\le a\le1\).

* The first column costs \(X^{o(1)}W^{(2-a)/3}\): its actual
  smooth gcd has \(O(X^{o(1)}W^{a/3})\) choices in its dyad and
  both quotients are at most \(O(W^{1-a})\).
* For fixed \(u_2\), the determinant puts \(v_2\) in a real
  interval of length \(O(M/W)\). Thus the second column costs
  \(X^{o(1)}W^{[1+(m-1)_+]/3}\). We may now enumerate \(g\) among
  the divisors of the actual nonzero \(\Delta_{12}\).
* For each \(j=3,4\), fix \(u_j\). Since all incident minors
  are divisible by \(g\), \((g,u_1)\) divides every \(v_1u_j\)
  including \(v_1u_1\); primitivity of \(u\) makes it a divisor
  of \(v_1\). Hence the congruence
  \(u_1v_j\equiv v_1u_j\bmod g\) has step at least \(g/W^{a_0}\).
  Within the same determinant interval the number of consecutive
  indices is \(O(1+W^{r+a_0-1})\). The true smooth AP bound charges
  \(X^{o(1)}W^{[1+(r+a_0-1)_+]/3}\) for this column including \(u_j\).

After weighting by \(J^{-1/3}\), the total is at most
\(X^{o(1)}W^{F/3}\) on this block, where
\[
          F=5-a+(m-1)_++2(r+a_0-1)_+-r\le6.                  \tag{5}
\]
Indeed if \(r+a_0\le1\) this is immediate. Otherwise \(m>1\)
and \(F=2+2m-|a-b|\). This proves (4), without assuming that
the other five minors are nonzero.

## 3. Strict improvement from a genuine projected modulus

For (2), we can discard any sector with \(F\le5.99\), in
particular \(m\le1.99\). We can also discard \(r<0.1\). To
check this, if \(a\ge0.1\) use (5): either \(F\le5.9\) or
\(b=m-r>1.89\) gives \(|a-b|>0.89\). If \(a<0.1\), instead
enumerate each of \(\Delta_{13},\Delta_{14}\) among
\(O(1+M/g)\) signed multiples of \(g\), including zero. A fixed
determinant puts \(u_j\) in a progression of step
\(u_1/(u_1,v_1)\), then fixes \(v_j\). Even without the weight
the first two columns and this pair of progressions together cost
\[
      X^{o(1)}W^{4/3+2r+2a/3}\ll X^{o(1)}W^{1.6}.
\]

Now choose the two anchors \(i,j\) attaining \(M\) as in §1,
not necessarily the pivot columns of §2. Let
\(a_i=\log_W\gcd(u_i,v_i)\), define \(a_j\) likewise, and set
\(c=\min(a_i,a_j)\). For fixed anchors, \(g\) remains divisor-many.
Either other column must have determinant divisible by \(g\)
against the lighter-gcd anchor. This is a lattice condition of
index at least \(g/W^c\), by the image of that determinant modulo
\(g\). For an index \(B\) lattice in a box of side \(W\), the
triangular Hermite steps \(B_1B_2=B\) give the smooth cap
\[
 X^{o(1)}\big[(1+W/B_1)(1+W/B_2)\big]^{1/3}
 \ll X^{o(1)}\left(W^2/\min(W,B)\right)^{1/3}.
\]
Thus another valid numerator in (5) is
\[
             8-a_i-a_j-2\min(1,(b-c)_+)-r.                  \tag{6}
\]
The combined gcd and step saving is at least \(2\min(1,b)\).
If \(0.05\le b\le1\) this gives a numerator at most
\(8-m-b\le5.96\); if \(b>1\) it gives at most \(6-r\le5.9\).
In what remains \(b<0.05,\ r>1.94\). Either anchor gcd exponent
\(\ge0.1\) also gives a numerator at most \(5.96\).

Write \(e_k=\gcd(M,|\Delta_{il}|,|\Delta_{jl}|)\), and \(e_l\)
with \(k,l\) interchanged. Both are divisors of \(M\), already
known once the anchors are fixed. If \(e_k\ge W^{0.3}\), the
column \(l\) has determinant zero modulo \(e_k\) against \(C_i\),
an index at least \(W^{0.2}\) since \(a_i<0.1\). The Hermite
bound saves \(0.2\) in the numerator \(8-r\); likewise for
\(e_l\). We are left with \(e_k,e_l<W^{0.3}\).

The projections of \(\Lambda\) onto the \(k,l\) axes now have
contents
\[
                  s_k=e_k/g,\qquad s_l=e_l/g .
\]
Indeed the first content is the order of \(C_k\) modulo the span
of the other three columns; the latter span has index \(e_k\)
in \(\mathbb Z^2\), and adjoining \(C_k\) reduces the index to
\(g\). Strip \(s_k,s_l\) from the respective physical prefixes
(nonempty only for smooth divisors). The reduced lattice has
index \(q=J/(s_ks_l)>W^{1.34}\) and both projections surjective.
It is therefore a graph \(z_k\equiv A z_l\bmod q\) for a unit
\(A\): lift the second coordinate 1, use the horizontal kernel
of step \(q\), and then use surjectivity on the first coordinate.

In the two reduced boxes take dyads \(V_i\asymp |d_i|/s_i\)
for \(i=k,l\). We have \(q\gg U^{0.67}\) and
\(q/V_i\ll U^2/D\). Thus \(q\) is polynomial and below each
height by a fixed power when \(D\ge U^{2+\epsilon}\). Apply
[the mixed-cell pairing bound (3)](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
with real parameter 1 and this permutation of residue classes,
including nonunits. This gives, for some fixed \(\rho>0\),
\[
 \ll X^{o(1)}(V_kV_l/q)^{1/3}q^{-\rho/3}
 \ll X^{o(1)}(D^2/J)^{1/3}q^{-\rho/3}.
\]
Here \(s_ks_lq=J\); there is no second charge for the same index.
Sum by (4). The complementary sectors already saved a fixed
power of \(U\) since \(W>U^{1/2}\), proving (2).

[Finite regression](../experiments/polylog_friable_prefix_plucker_average.py):
integer elimination, the index and projection contents, the
primitive-pair gcd, graph reduction, and the piecewise exponent
ledger. These tests do not verify the asymptotic gap input or
give a bound on the number of distinct singleton normals.
