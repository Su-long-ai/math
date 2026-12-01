# A02 — assigned-prime hyperbola incidence and nonzero centered-residue dispersion

**Status: PROVED.**

This note attacks the live A02/A03 blocker after the zero/equality branches have
already been deleted.

For a fixed real first-prime color \(p\) and exact scalar level \(t\), let
\(\mathcal R_{p,t}\) be any selected family of colored four-root records.  For

\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]

put

\[
\phi(X)=3aX^2+2bX,
\]

and attach to one record \(r=(x,y,z,w)\) the two A03 pair-potential residues

\[
A(r)=\phi(x)+\phi(w)\pmod p,\qquad
B(r)=\phi(y)+\phi(z)\pmod p.
\tag{1}
\]

A03's exact two-potential identity says that for two records \(r_0,r_1\)

\[
\boxed{
W_\square
=
-\bigl(A(r_1)-A(r_0)\bigr)
 \bigl(B(r_1)-B(r_0)\bigr).
}
\tag{2}
\]

A02's feature-bucket theorem says, uniformly in every residue \(\alpha,\beta\),

\[
\#\{r\in\mathcal R_{p,t}:A(r)=\alpha\}
\ll_{P,\eta}M^\eta n,
\tag{3}
\]

\[
\#\{r\in\mathcal R_{p,t}:B(r)=\beta\}
\ll_{P,\eta}M^\eta n.
\tag{4}
\]

The point of this note is that (2)--(4) already imply a power-saving incidence
bound for every **nonzero assigned-prime residue** of \(W_\square\).

## 1. Weighted translated-hyperbola lemma

Let \(w:\mathbf F_p^2\to\mathbf R_{\ge0}\) be finitely supported and put

\[
m=\sum_{z}w(z).
\]

Assume every point weight is at most \(L\).  For \(c\in\mathbf F_p^\times\)
define

\[
N_c
=
\sum_{z=(a,b)}
\sum_{z'=(a',b')}
w(z)w(z')
\,1_{(a'-a)(b'-b)=c}.
\tag{5}
\]

Then

\[
\boxed{
N_c\le \sqrt{3L}\,m^{3/2}.
}
\tag{6}
\]

### Proof

For \(z=(a,b)\), let

\[
\mathcal H_z(c)
=
\{(X,Y):(X-a)(Y-b)=c\},
\]

and put

\[
g(z)=\sum_{z'\in\mathcal H_z(c)}w(z').
\]

Then

\[
N_c=\sum_z w(z)g(z),
\]

so weighted Cauchy gives

\[
N_c^2
\le
m\sum_z w(z)g(z)^2.
\tag{7}
\]

Expand the second factor:

\[
\sum_z w(z)g(z)^2
=
\sum_{u,v}w(u)w(v)
\sum_{\substack{z:\\u,v\in\mathcal H_z(c)}}w(z).
\tag{8}
\]

If \(u=v\), the innermost weighted sum is at most \(m\).  Hence the diagonal
part of (8) is at most

\[
m\sum_u w(u)^2
\le Lm^2.
\tag{9}
\]

If \(u\ne v\), use the symmetry

\[
u\in\mathcal H_z(c)
\iff
z\in\mathcal H_u(c).
\]

Thus the admissible centers \(z\) lie in

\[
\mathcal H_u(c)\cap\mathcal H_v(c).
\]

Two distinct translated hyperbolas of the same nonzero determinant meet in at
most two points: subtracting their equations gives a nonzero affine line,
whose intersection with either hyperbola has degree at most two.  Therefore

\[
\sum_{\substack{z:\\u,v\in\mathcal H_z(c)}}w(z)
\le2L.
\tag{10}
\]

The off-diagonal part of (8) is at most

\[
2L\sum_{u\ne v}w(u)w(v)\le2Lm^2.
\tag{11}
\]

Combining (7), (9), and (11),

\[
N_c^2\le3Lm^3,
\]

which is (6).

This is a weighted \(K_{2,3}\)-free incidence estimate, but no external
incidence theorem is needed.

## 2. Zero product and support lower bound

Now suppose, more strongly, that every vertical and horizontal coordinate
bucket has total weight at most \(L\):

\[
\max_a\sum_b w(a,b)\le L,\qquad
\max_b\sum_a w(a,b)\le L.
\tag{12}
\]

The number of ordered pairs with zero coordinate product is

\[
N_0
=
\#_w\{(z,z'):(a'-a)(b'-b)=0\},
\]

and by the union bound

\[
\boxed{
N_0\le2Lm.
}
\tag{13}
\]

If \(m\ge4L\), at least \(m^2/2\) ordered pairs have nonzero product.  By (6),

\[
\boxed{
\#\{c\in\mathbf F_p^\times:N_c>0\}
\ge
\frac1{2\sqrt3}\sqrt{\frac mL}.
}
\tag{14}
\]

More generally, for any residue menu
\(\mathcal C\subset\mathbf F_p^\times\) of size \(J\),

\[
\boxed{
\sum_{c\in\mathcal C}N_c
\le
J\sqrt{3L}\,m^{3/2}.
}
\tag{15}
\]

Thus a menu with

\[
J=o\!\left(\sqrt{\frac mL}\right)
\]

cannot carry a positive proportion of all nonzero-product pairs.

## 3. Apply to one genuine \((p,t)\) color cell

For a fixed colored level \((p,t)\), define the weight

\[
w_{p,t}(\alpha,\beta)
=
\#\{r\in\mathcal R_{p,t}:
A(r)=\alpha,\ B(r)=\beta\}.
\tag{16}
\]

Let

\[
m_{p,t}=|\mathcal R_{p,t}|.
\]

Equations (3)--(4) imply (12) with

\[
L\ll_{P,\eta}M^\eta n.
\tag{17}
\]

In particular every point weight is also at most \(L\), so the hyperbola lemma
applies.

By (2), fixing a nonzero assigned-prime residue

\[
W_\square\equiv \rho\pmod p
\]

is exactly (5) with \(c=-\rho\).  Therefore

\[
\boxed{
N_{p,t}(\rho)
\ll_{P,\eta}
M^{\eta/2}n^{1/2}m_{p,t}^{3/2},
\qquad \rho\ne0.
}
\tag{18}
\]

Also

\[
\boxed{
N_{p,t}(0)
\ll_{P,\eta}
M^\eta n\,m_{p,t}.
}
\tag{19}
\]

Hence whenever

\[
m_{p,t}\gg M^\eta n,
\]

the centered label must occupy many **nonzero residues modulo its actual
assigned prime**:

\[
\boxed{
\#\operatorname{supp}_{\mathbf F_p^\times}(W_\square)
\gg_{P,\eta}
M^{-\eta/2}
\sqrt{\frac{m_{p,t}}n}.
}
\tag{20}
\]

This is a modular statement on the real color \(p\), not an auxiliary modulus.

## 4. Fixed-ratio heavy branch

On a fixed-ratio dyadic counterexample branch, A02's per-prime colored
transfer gives

\[
T_{\rm col}
=
\sum_{p,t}m_{p,t}^2
\ge
n^{5+\delta/2-o(1)}.
\tag{21}
\]

The total number of record-prime incidences is only

\[
\sum_{p,t}m_{p,t}\ll n^{4+o(1)},
\tag{22}
\]

because one nonzero exact scalar level has only \(O(1)\) first-range prime
divisors.

Fix any \(\varepsilon>0\).  The cells with

\[
m_{p,t}<n^{1+\delta/2-\varepsilon}
\tag{23}
\]

contribute at most

\[
n^{1+\delta/2-\varepsilon}
\sum_{p,t}m_{p,t}
\le
n^{5+\delta/2-\varepsilon+o(1)}
=
o(T_{\rm col})
\tag{24}
\]

to (21).  Thus almost all of the colored pair mass can be retained on cells
satisfying (23) in the reverse direction.

Choose the divisor exponent in (17) arbitrarily small relative to
\(\varepsilon\).  On every retained cell, (20) gives

\[
\boxed{
\#\operatorname{supp}_{\mathbf F_p^\times}(W_\square)
\ge
n^{\delta/4-\varepsilon-o(1)}.
}
\tag{25}
\]

Since \(\varepsilon\) is arbitrary, the exponent-scale conclusion is

\[
\boxed{
\text{assigned-prime centered residue support }
\ge n^{\delta/4-o(1)}
}
\tag{26}
\]

on the power-scale colored cells carrying essentially all of
\(T_{\rm col}\).

This is the first power-scale obstruction to the previously open modular
collapse scenario.

## 5. Adaptive residue menus are power-negligible

The menu in (15) may be chosen separately for every \((p,t)\) cell.  On the
retained cells from Section 4,

\[
\frac{
\text{pairs captured by a \(J\)-residue menu}
}{
m_{p,t}^2
}
\ll
J\sqrt{\frac{M^\eta n}{m_{p,t}}}.
\tag{27}
\]

Consequently, for every fixed \(\varepsilon>0\), even an independently chosen
menu of size

\[
J\le n^{\delta/4-2\varepsilon}
\tag{28}
\]

captures only an

\[
n^{-\varepsilon+o(1)}
\]

fraction of the retained colored pair mass, after the harmless choice of
small divisor exponents.

So the residual cannot be carried by a bounded, subpower, or even moderately
small positive-power menu of \(W_\square\bmod p\) values per color cell.

## 6. Relation to A03 checkpoint 8 and A09 checkpoint 8

A03 checkpoint 8 proves that the **exact integer** centered label already has
third-scale fixed-value fibres and support

\[
n^{2+\delta/2-o(1)}
\]

on the marked same-level reservoir.

A09 checkpoint 8 independently proves that the exact joint code

\[
(\Delta t,\Delta h,\Delta q,W_\square)
\]

has support \(n^{6-o(1)}\) and fixed joint-value fibre \(n^{2+o(1)}\) on the
popular rectangle family.

The present result is different: it controls reduction of \(W_\square\)
modulo the **record's own genuine first-prime color**.  It proves that the
remaining exact support cannot collapse to fewer than
\(n^{\delta/4-o(1)}\) nonzero residues on the power-scale color cells.

## 7. What remains open

This does **not** yet finish the scalar fifth-scale theorem.

The first-prime field has size

\[
p=n^{2-o(1)},
\]

while (26) only forces a positive-power sparse subset of its nonzero residues.
The next step must exploit this residue dispersion **with signs or across
colors**, rather than seek another one-coordinate deletion.

Concrete successors:

1. combine (18) with A01's signed/cofactor determinant orthogonality to gain
   cancellation across the \(n^{\delta/4-o(1)}\) residues;
2. feed (18) into A03's requested residue-energy sum
   \(\sum_{p,t,\rho}N_{p,t}(\rho)^2\);
3. test whether the smooth first-prime score-cubic geometry improves the
   bucket scale \(L=M^\eta n\).  Any genuine improvement of \(L\) strengthens
   the exponent \(\delta/4\) immediately.
