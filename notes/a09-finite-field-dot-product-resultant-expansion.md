# A09 — finite-field dot-product expansion for the actual resultant rectangle kernel

Status: **PROVED external-theorem adaptation**.

This note attaches a finite-field dot-product incidence theorem directly to the actual root-pair rectangle identity proved on A04.  It gives a quantitative expansion theorem for the nonzero mixed-resultant branch; it is not a generic literature summary.

## 1. Live A04 input

For an outer actual pair \(U=(x,w)\), put
\[
s=x+w,\qquad p_0=xw,
\]
and for an inner actual pair \(V=(y,z)\), put
\[
r=y+z,\qquad v=yz.
\]
The resultant kernel can be written
\[
R(U,V)=p_0^2+v^2+A(U)\cdot B(V),
\]
where
\[
A(U)=(p_0,-p_0s,s^2,-s),
\]
\[
B(V)=(r^2-2v,r,v,rv).
\]
Therefore on a rectangle \((U_0,U_1;V_0,V_1)\),
\[
\Delta_\square R
=
R(U_0,V_0)-R(U_0,V_1)-R(U_1,V_0)+R(U_1,V_1)
=
\Delta A\cdot\Delta B,
\tag{1}
\]
with \(\Delta A=A(U_0)-A(U_1)\) and
\(\Delta B=B(V_0)-B(V_1)\).

A04 already proves that the genuine high branch contains
\(n^{8-o(1)}\) eight-root-distinct actual pair rectangles.

## 2. External input: weighted dot-product incidence over \(\mathbf F_q^4\)

For a finite field \(\mathbf F_q\), nonnegative functions
\(f,g:\mathbf F_q^d\to\mathbb R_{\ge0}\), and \(\lambda\ne0\),
the standard finite-field dot-product estimate gives
\[
\sum_{a\cdot b=\lambda}f(a)g(b)
=
q^{-1}\|f\|_1\|g\|_1
+
O\!\left(q^{(d-1)/2}\|f\|_2\|g\|_2\right).
\tag{2}
\]
For \(d=4\), the error factor is \(q^{3/2}\).

This is the weighted form of the Hart--Iosevich--Koh--Rudnev
dot-product / hyperplane incidence estimate; see
https://arxiv.org/abs/0707.3473 .
The same formulation is reproduced as the finite-field hyperplane
incidence theorem in later expositions.

Only the nonzero level \(\lambda\ne0\) is used below.  The zero level is
deliberately left as the algebraic orthogonality branch.

## 3. The two difference maps are injective off one simple degeneracy

Work modulo a prime \(\ell\).

### Outer map

Suppose
\[
d=s_0-s_1\ne0\pmod\ell.
\]
From
\[
\Delta A
=
(p_0-p_1,\,-p_0s_0+p_1s_1,\,
 s_0^2-s_1^2,\,-s_0+s_1)
\]
one recovers the two symmetric pair cells uniquely:

1. the fourth coordinate gives \(d\);
2. the third gives
   \[
   s_0+s_1=(s_0^2-s_1^2)/d;
   \]
   hence \(s_0,s_1\);
3. the first gives \(e=p_0-p_1\);
4. the second equals
   \[
   -p_0s_0+p_1s_1=-e s_0-p_1d,
   \]
   so \(p_1\), then \(p_0\), are determined.

Thus the map
\[
((s_0,p_0),(s_1,p_1))\mapsto\Delta A
\]
is injective whenever \(s_0-s_1\ne0\pmod\ell\).

### Inner map

Suppose
\[
d=r_0-r_1\ne0\pmod\ell.
\]
Write \(e=v_0-v_1\).  From
\[
\Delta B
=
(r_0^2-r_1^2-2e,\ d,\ e,\ r_0v_0-r_1v_1)
\]
the second and third coordinates give \(d,e\); the first gives
\[
r_0+r_1=(\Delta B_1+2e)/d,
\]
hence \(r_0,r_1\).  Finally
\[
r_0v_0-r_1v_1=dv_1+r_0e
\]
recovers \(v_1\), then \(v_0\).

Hence the corresponding inner difference map is also injective off
\(r_0-r_1=0\pmod\ell\).

This injectivity is the extra structure that makes the external
incidence theorem useful here; a generic arbitrary multiset in
\(\mathbf F_\ell^4\) would not give the required \(L^2\) norm.

## 4. Residue-pair weights

Let
\[
c_a=\#\{x\in A:x\equiv a\pmod\ell\},\qquad
S_2(\ell)=\sum_{a\bmod\ell}c_a^2.
\]
Let \(W_{s,p_0}\) be the number of ordered physical pairs
\((x,w)\in A^2\) whose residue roots have symmetric coordinates
\((s,p_0)\).

A quadratic over \(\mathbf F_\ell\) has at most two ordered root
orientations, so
\[
\sum_{s,p_0}W_{s,p_0}^2\ll S_2(\ell)^2.
\tag{3}
\]
The same bound holds for the inner pair-cell weights.

Define \(f(a)\) to be the total weight of ordered outer cell-pairs
whose \(\Delta A=a\), restricted to
\(s_0-s_1\not\equiv0\pmod\ell\).  By the injectivity above,
\[
\|f\|_1\le n^4,\qquad
\|f\|_2
\ll S_2(\ell)^2.
\tag{4}
\]
Likewise for the inner difference weight \(g\),
\[
\|g\|_1\le n^4,\qquad
\|g\|_2
\ll S_2(\ell)^2.
\tag{5}
\]

## 5. Choose one good prime at scale \(n^{8/5}\)

Take
\[
L=n^{8/5}
\]
up to a harmless dyadic \(n^{o(1)}\) adjustment and let
\(\ell\in[L,2L]\) be prime.

Because \(M\asymp n^2\) and \(L^2\gg M\), any fixed nonzero physical
difference \(x-y\) is divisible by at most one prime in this band.
Therefore, summing over band primes,
\[
\sum_{\ell\sim L}(S_2(\ell)-n)\ll n^2.
\tag{6}
\]
Since there are \(L^{1-o(1)}\) primes in the band, for all but a
negligible fraction,
\[
S_2(\ell)=n^{1+o(1)}.
\tag{7}
\]

Let \(D_s(\ell)\) count ordered outer pair-vertex pairs with
\[
s_0\ne s_1\quad\text{over }\mathbb Z,\qquad
\ell\mid s_0-s_1.
\]
Again one nonzero integer of size \(O(M)\) has at most one prime
divisor in the band, hence
\[
\sum_{\ell\sim L}D_s(\ell)\ll n^4.
\]
Thus one may require
\[
D_s(\ell)\le n^{4}/L^{1-o(1)}
=n^{12/5+o(1)}.
\tag{8}
\]
The identical bound holds for the inner sum difference:
\[
D_r(\ell)\le n^{12/5+o(1)}.
\tag{9}
\]

Finally fix an exact integer
\[
\lambda=\Delta_\square R\ne0.
\]
Because each resultant has size \(O(M^4)\), one has
\(|\lambda|=O(M^4)=n^{8+o(1)}\).  Only \(O(1)\) primes in
\([L,2L]\) can divide \(\lambda\).  Hence a prime satisfying
(7)--(9) and \(\ell\nmid\lambda\) exists.

## 6. Fixed nonzero mixed-resultant fibre

Count all physical pair quadruples
\[
(U_0,U_1,V_0,V_1)
\]
with exact
\[
s_0\ne s_1,\qquad r_0\ne r_1,
\qquad
\Delta_\square R=\lambda\ne0.
\]
Ignoring the actual graph-edge and scalar-level restrictions only enlarges
the count, so this is an upper bound for genuine A04 rectangles.

For the part with both differences nonzero modulo \(\ell\), apply (2),
(4), and (5):
\[
N_{\mathrm{good}}(\lambda)
\ll
\frac{n^8}{\ell}
+
\ell^{3/2}S_2(\ell)^4.
\]
At \(\ell\asymp n^{8/5}\),
\[
\frac{n^8}{\ell}=n^{32/5},
\]
and by (7),
\[
\ell^{3/2}S_2(\ell)^4
=
n^{12/5+o(1)}n^4
=
n^{32/5+o(1)}.
\tag{10}
\]

If \(\ell\mid s_0-s_1\) but the exact integer difference is nonzero,
choose the offending outer pair-pair in \(D_s(\ell)\) ways and the two
inner pair vertices arbitrarily:
\[
N_s\le D_s(\ell)n^4
\le n^{32/5+o(1)}.
\tag{11}
\]
Similarly,
\[
N_r\le n^{32/5+o(1)}.
\tag{12}
\]

Combining (10)--(12) gives the quantitative fibre theorem
\[
\boxed{
\#\{(U_0,U_1,V_0,V_1):
s_0\ne s_1,\ r_0\ne r_1,\
\Delta_\square R=\lambda\}
\ll n^{32/5+o(1)}
}
\tag{13}
\]
for every fixed nonzero integer \(\lambda\).

No uniformity in a preselected prime is assumed: the good prime is chosen
for the exact fibre being bounded, which is legitimate because the final
count is an integer count independent of that auxiliary prime.

## 7. Exact sum-degenerate branches are negligible in the A04 reservoir

The number of ordered outer pair-vertex pairs with
\[
s_0=s_1
\]
is the additive energy of \(A\) under pair sums and is trivially at most
\(n^3\): three roots determine the fourth.  Multiplying by the
\(n^4\) possible ordered inner pair-vertex pairs gives at most \(n^7\)
rectangles.  The same holds for \(r_0=r_1\).

Hence the \(n^{8-o(1)}\) genuine A04 rectangle reservoir loses only
\(O(n^7)\) rectangles when the exact \(s\)- and \(r\)-degenerate branches
are removed.

## 8. Direct consequence for the live residual

After deleting the exact sum-degenerate branches, split the genuine A04
rectangles by
\[
\Delta_\square R=0
\quad\text{or}\quad
\Delta_\square R\ne0.
\]

- If the zero branch contains \(n^{8-o(1)}\) rectangles, the residual has
  concentrated on the explicit algebraic orthogonality locus
  \[
  \Delta A\cdot\Delta B=0.
  \]
  This is exactly the determinant-zero / exceptional branch A04 planned to
  classify next.

- Otherwise the nonzero branch contains \(n^{8-o(1)}\) rectangles.  By
  (13), one exact nonzero value carries at most
  \(n^{32/5+o(1)}\) rectangles.  Therefore the number of distinct achieved
  nonzero mixed-resultant values is at least
  \[
  n^{8-32/5-o(1)}
  =
  \boxed{n^{8/5-o(1)}}.
  \tag{14}
  \]

Thus the nondegenerate root-level rectangle branch has a genuine
**expansion dichotomy**: either power-scale mass lies on the algebraic
orthogonality surface, or the mixed resultant expands to at least
\(n^{8/5-o(1)}\) distinct exact integers.

This is a direct reduction of the current residual.  It also creates a
clean interface to:
- A02: classify / count the zero orthogonality branch;
- A03: exploit additive separation of resultant labels;
- A09 checkpoint 1: apply the dyadic energy large sieve if a future signed
  phase reaches these achieved mixed-resultant labels.

## 9. Boundary of the theorem

The finite-field estimate used here does not control the zero dot-product
level sharply enough for the current purpose.  No claim is made that
\(\Delta A\cdot\Delta B=0\) is small.

That zero branch is not a defect of the adaptation: isolating it as the
only possible high-concentration branch is the structural gain.
