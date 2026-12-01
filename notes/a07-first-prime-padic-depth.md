# A07 — exact p-adic depth of the reduced primitive determinant

**Status: PROVED conditional first-prime reduction.** This note applies only
on the genuine first-prime subcase already isolated by A02. It does not
assert that an arbitrary fixed nonzero level carries such a prime.

Work on the one-sign depressed tail with
\[
\tau=f(x)+f(w)-f(y)-f(z)=sa-rb\ne0,
\]
\[
s=x+w,\quad r=y+z,\qquad
a=x^2-xw+w^2+\kappa,\quad
b=y^2-yz+z^2+\kappa.
\]
Use A07's primitive determinant decomposition
\[
g=(s,r),\quad h=(a,b),
\]
\[
s=gs_0,\quad r=gr_0,\qquad
a=ha_0,\quad b=hb_0,
\]
so
\[
(s_0,r_0)=(a_0,b_0)=1,\qquad
D:=s_0a_0-r_0b_0=\frac{\tau}{gh}\ne0.
\tag{1}
\]

Assume the A02 first-prime cleanup has been made. Thus a genuine prime
\[
p=M^{1-o(1)}
\]
satisfies
\[
p\mid\tau,\qquad p\nmid srab,
\tag{2}
\]
and therefore
\[
p\nmid gh\,s_0r_0a_0b_0,\qquad p\mid D.
\tag{3}
\]

## 1. Only three p-adic determinant depths

All transformed physical roots have size \(O_P(M)\), hence
\[
|s_0|,|r_0|\ll_P M/g,\qquad
|a_0|,|b_0|\ll_P M^2/h
\]
and in particular
\[
|D|\ll_P M^3.
\tag{4}
\]

Since \(p=M^{1-o(1)}\), for sufficiently large \(M\),
\[
p^4>M^3.
\]
Consequently
\[
\boxed{
e:=v_p(D)=v_p(\tau)\in\{1,2,3\}.
}
\tag{5}
\]
The equality of valuations uses \(p\nmid gh\).

Thus the genuine first-prime branch has only three valuation-ring depths;
there is no unbounded \(p\)-adic tower hidden in the fixed-level problem.



### Height of the gcd slice at each depth

There is one further exact exponent restriction. Since
\[
p^e\mid D=\tau/(gh)
\]
and \(|\tau|\ll_P M^3\),
\[
\boxed{
gh\ll_P \frac{M^3}{p^e}.
}
\tag{5a}
\]
At the genuine first-prime scale this becomes
\[
\begin{array}{c|c}
e&gh\\ \hline
1&\le M^{2+o(1)},\\
2&\le M^{1+o(1)},\\
3&\le M^{o(1)}.
\end{array}
\tag{5b}
\]

In particular, at depth three the common pair-sum gcd and common quadratic
cofactor gcd are both individually subpower.  There is no hidden large
integer rescaling left in that branch.

## 2. Exact projective slope contact

Because every matrix entry is a \(p\)-unit, (1) gives
\[
\frac{s_0}{r_0}-\frac{b_0}{a_0}
=
\frac{D}{r_0a_0}.
\tag{6}
\]
Hence, in \(\mathbf Z_p\),
\[
\boxed{
\frac{s_0}{r_0}\equiv\frac{b_0}{a_0}\pmod{p^e},
\qquad
\frac{s_0}{r_0}\not\equiv\frac{b_0}{a_0}\pmod{p^{e+1}}.
}
\tag{7}
\]

Writing
\[
D=p^eD_*,\qquad p\nmid D_*,
\]
the first transverse digit is exact:
\[
\boxed{
p^{-e}
\left(
\frac{s_0}{r_0}-\frac{b_0}{a_0}
\right)
\equiv
D_*(r_0a_0)^{-1}
\pmod p.
}
\tag{8}
\]
After fixing \(g,h\), the numerator \(D_*\) is fixed. So the first
nonzero transverse \(p\)-adic digit is not a free label: it is the reciprocal
of the physical cross product \(r_0a_0\), up to one fixed scalar.

There are only \(M^{o(1)}\) possible pairs \((g,h)\) on one fixed level,
because \(gh\mid\tau\). Hence a superlinear first-prime subfamily may be
pigeonholed to fixed \(g,h,D,D_*,e\) at only subpower cost.

## 3. Primitive projective lattice lemma

Let \(q\ge2\), \(B\ge1\), and let \(\lambda\in(\mathbf Z/q\mathbf Z)^\times\).
The number of primitive integer pairs
\[
(u,v)=1,\qquad |u|,|v|\le B,\qquad q\nmid v,
\]
satisfying
\[
u\equiv\lambda v\pmod q
\tag{9}
\]
is
\[
\boxed{
O\!\left(1+\frac{B^2}{q}\right).
}
\tag{10}
\]

Proof. The solutions form the rank-two lattice
\[
L_\lambda=\{(u,v):u-\lambda v\equiv0\pmod q\},
\qquad \det L_\lambda=q.
\]
Choose a nonzero lattice vector \(z\) of minimal sup norm \(\rho\).

If \(\rho<q/(2B)\), then any other vector \(z'\) in the \(B\)-box has
\[
|\det(z,z')|<q.
\]
But the determinant of two lattice vectors is divisible by \(q\), so it
vanishes. Thus every point in the box lies on the rational line spanned by
\(z\). There are at most two primitive points on that line, namely the two
primitive orientations.

Otherwise \(\rho\ge q/(2B)\). A standard fundamental-parallelogram count
in a square of side \(O(B)\) gives
\[
O\!\left(1+\frac{B}{\rho}+\frac{B^2}{q}\right)
=
O\!\left(1+\frac{B^2}{q}\right).
\]
This proves (10), uniformly in \(\lambda\).

## 4. Depth at least two makes the pair-sum slope nearly injective

Fix one \(g,h\)-slice and the projective residue
\[
\lambda\equiv s_0r_0^{-1}\pmod{p^e}.
\]
Apply (10) with
\[
q=p^e,\qquad B\ll_P M/g.
\]
The number of primitive pair-sum vectors \((s_0,r_0)\) with this
\(\lambda\) is
\[
\ll_P
1+\frac{M^2}{g^2p^e}.
\tag{11}
\]

For
\[
e\ge2
\]
and \(p=M^{1-o(1)}\),
\[
\boxed{
\#\{(s_0,r_0)\text{ at fixed }\lambda\}
\le M^{o(1)}.
}
\tag{12}
\]

Once the exact pair sums \(s=gs_0,r=gr_0\) are fixed, the fixed nonzero
scalar equation is a binary quadratic norm in the two same-sign pair
differences. The uniform norm theorem in pair-sum-norm-bands.md gives
\(M^{o(1)}\) lifts off its homogeneous resonance. The homogeneous resonance
over the entire fixed nonzero level is already target-sized: its
sum-difference parameter divides a fixed multiple of \(\tau\), leaving
divisor-many resonant pair-sum classes, each with at most \(O(n)\) actual
points.

Therefore, after deleting a pointwise \(M^\eta n\) resonant sector,
\[
\boxed{
e\ge2
\quad\Longrightarrow\quad
m_{\tau,g,h,\lambda}\ll M^\eta.
}
\tag{13}
\]

So any superlinear depth-2 or depth-3 first-prime level must occupy
essentially one new projective slope modulo \(p^e\) per surviving record.

## 5. The only large projective fibre is depth one

At \(e=1\), the same lattice argument gives only
\[
\boxed{
\#\{(s_0,r_0)\text{ at fixed }\lambda\}
\ll
1+\frac{M^2}{g^2p}
=
M^{o(1)}\left(1+\frac{M}{g^2}\right).
}
\tag{14}
\]
Thus the potentially large p-adic slope fibre is confined to
\[
e=1
\quad\text{and}\quad
g\ll M^{1/2+o(1)}.
\tag{15}
\]

If \(g\ge M^{1/2-o(1)}\), even depth one has subpower projective fibres.

This isolates a strictly narrower first-prime residual than the generic
rank-one-mod-\(p\) determinant formulation:

> the only branch where projective slope multiplicity can itself hide a
> power of \(M\) is the simple determinant valuation
> \(v_p(\tau)=1\) with small pair-sum gcd \(g\).

Depths two and three are already projectively dispersed.

## 6. Interface with the lifted-root / external searches

Equation (8) should be kept together with the exact quotient-lift data from
A01/A09. It says that after a fixed \(g,h\) slice, the first transverse
valuation-ring digit is
\[
D_*(r_0a_0)^{-1}\pmod p,
\]
not an arbitrary phase.

Thus an external theorem aimed at the first-prime subcase need only handle:

1. depth \(e=1\), small \(g\), where a projective residue can have a large
   physical fibre; or
2. aggregation/cancellation across the already near-injective slopes in
   depths \(e=2,3\).

Generic determinant-method bounds that treat all valuation depths uniformly
discard this extra structure.

The all-integer no-prime branch, including \(\tau=\pm1\), is unaffected by
this conditional reduction.
