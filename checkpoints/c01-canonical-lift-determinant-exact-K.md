# C01 checkpoint 08 — the canonical two-lift determinant is exactly the B09 quotient lift

**Status: PROVED exact interface + fixed-inner fibre theorem. Scalar eighth remains OPEN.**

This identifies the precise arithmetic link between C04's canonical
two-representative code and the exact B09/A01 lift coordinate.

For one cleaned \(p\)-divisible four-root transition write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
\[
t=jq-j'q'=pK,\qquad K\ne0.
\tag{1}
\]
Let \(a\in\{1,\ldots,p-1\}\) be the canonical slope representative
\[
j\equiv a j'\pmod p,
\qquad
q'\equiv a q\pmod p.
\tag{2}
\]

Use C04's two deterministic directions
\[
(1,a),\qquad(1,a-p)
\]
and rename their two exact lift pairs
\[
A_0=\frac{j-a j'}p,\qquad
B_0=\frac{q'-a q}p,
\tag{3}
\]
\[
A_1=\frac{j-(a-p)j'}p,\qquad
B_1=\frac{q'-(a-p)q}p.
\tag{4}
\]

Then
\[
A_1-A_0=j',
\qquad
B_1-B_0=q.
\tag{5}
\]

The new point is that the B09 quotient lift itself is the symplectic
determinant of these two canonical lift vectors:

\[
\boxed{
K=A_0B_1-A_1B_0.
}
\tag{6}
\]

Thus the exact B09 \(K\)-coordinate and the C04 canonical code are not
independent bookkeeping labels.

---

## 1. Proof of the determinant identity

From (3),
\[
j=a j'+pA_0,
\qquad
q'=a q+pB_0.
\]
Substitute into (1):
\[
\begin{aligned}
t
&=(a j'+pA_0)q-j'(a q+pB_0)\\
&=p(A_0q-j'B_0).
\end{aligned}
\]
Hence
\[
K=A_0q-j'B_0.
\tag{7}
\]
Now use (5):
\[
\begin{aligned}
K
&=A_0(B_1-B_0)-(A_1-A_0)B_0\\
&=A_0B_1-A_1B_0.
\end{aligned}
\]
This proves (6).

No reduction modulo \(p\) remains in (6): it is an exact integer identity.

---

## 2. Immediate arithmetic consequences

Since \(K\ne0\),
\[
(A_0,B_0)\ne(0,0),
\qquad
(A_1,B_1)\ne(0,0).
\tag{8}
\]

For fixed \(K,A_0,B_0\), the second lift vector lies on the affine
integer determinant line
\[
\boxed{
A_0B_1-A_1B_0=K.
}
\tag{9}
\]

Put
\[
d=\gcd(A_0,B_0).
\]
A necessary condition for this line to contain an integer point is
\[
d\mid K.
\tag{10}
\]
If one solution \((A_1^\ast,B_1^\ast)\) exists, all integer solutions are
\[
\boxed{
(A_1,B_1)
=
(A_1^\ast,B_1^\ast)
+s\left(\frac{A_0}{d},\frac{B_0}{d}\right),
\qquad s\in\mathbf Z.
}
\tag{11}
\]

Thus a lift-rich family at one exact \(K\) is an exact one-dimensional
integer lattice family, not an arbitrary cloud of code values.

---

## 3. Fixed compressed inner pair: fixed first lift vector and \(K\) have constant fibre

Now specialize to the C01 alternate fan.  Fix the compressed physical
inner pair
\[
V_0=(y,z).
\tag{12}
\]
Here \(z\) is the first endpoint of the second original chord, so
\[
j'=z-w.
\]

Fix also
\[
(A_0,B_0,K).
\]

For the fixed physical anchor \(z\), the cubic divided difference of the
second chord is
\[
q'=P[z,w],
\]
while
\[
q=P[z,w]\ \text{or}\ P[x,y]
\]
depends on the chosen orientation.  In the orientation of (1), the
quantity needed in (7) is the divided difference \(q=P[z,w]\) associated
to the \(j'\)-chord after the canonical C04 relabelling.  Equivalently,
after swapping the names of the two chord factors if necessary, one has
a genuine quadratic polynomial
\[
Q_z(j')
=
P[z,z-j']
=
\frac{P(z)-P(z-j')}{j'}
\tag{13}
\]
for \(j'\ne0\).  Its leading coefficient is the nonzero cubic leading
coefficient of \(P\).

Equation (7) becomes
\[
\boxed{
K=A_0Q_z(j')-B_0j'.
}
\tag{14}
\]

If \(A_0\ne0\), (14) is a genuine quadratic equation in \(j'\), hence has
at most two integer solutions.

If \(A_0=0\), then \(K\ne0\) forces \(B_0\ne0\), and (14) gives
\[
j'=-K/B_0,
\]
so there is at most one solution.

Therefore
\[
\boxed{
\#\{j': V_0,A_0,B_0,K\text{ fixed}\}\le2.
}
\tag{15}
\]

Once \(j'\) is fixed, \(w=z-j'\) is fixed.  Equations (3) and the fixed
inner endpoint \(y\) determine \(j\) and hence \(x=y+j\).  Consequently,
after the finite role/orientation choices,
\[
\boxed{
\#\{\text{physical transitions with fixed }
(V_0,A_0,B_0,K)\}
=O(1).
}
\tag{16}
\]

At critical physical lifting \(M/p=n^{o(1)}\), the same statement is
\(M^{o(1)}\) under the looser residue-to-integer convention.

---

## 4. A fixed first lift vector forces exact-\(K\) spread

Keep \(V_0,A_0,B_0\) fixed but allow the fan to vary.

Equation (14) shows that the map
\[
j'\longmapsto K
\]
has fibres of size at most two. Hence a family of \(R\) physical
transitions with fixed \((V_0,A_0,B_0)\) realizes
\[
\boxed{
\gg R\,M^{-o(1)}
}
\tag{17}
\]
distinct exact quotient lifts \(K=t/p\).

This is important because \(K\) is already a legitimate B09 direct-sum
coordinate.  A linear exact-line family with fixed first canonical lift
vector therefore cannot remain coherent inside one B09 \(K\)-slice.

The A08.17 matching remains compatible: its varying second lift is
accompanied by variation of the exact physical anchor/inner data; (17)
only applies after the C01 compressed inner pair has been fixed.

---

## 5. Relation to the phase/lift dichotomy

Checkpoint 07 proved that a fixed-inner fan is linearly rich in either

- cofactor phases \(\lambda=a-a^{-1}\), or
- canonical lift differences \(A_1-A_0=j'\).

Equation (6) upgrades the second branch.  The lift difference is coupled to
the exact B09 coordinate by
\[
K=A_0(B_1-B_0)-(A_1-A_0)B_0.
\tag{18}
\]

Therefore a lift-rich fan admits the further split:

1. **many first lift vectors \((A_0,B_0)\):** genuine C04/B01 lift-code
   spread;
2. **one/few first lift vectors:** by (17), the fan is linearly rich in
   exact \(K\)-values.

The second case is not a new positive multiplicity: exact \(K\) can be
retained as a Hilbert/direct-sum coordinate throughout the B09 partial
unitary.

---

## 6. Operator consequence and the next audit

This checkpoint does **not** by itself prove that exact-\(K\) spread gives
a scalar saving.  One must verify where the C01 compression map is allowed
to retain \(K\) (equivalently exact \(t=pK\)) as an output Hilbert
coordinate before the A01 class-sum map is applied.

The next exact question is now sharply posed:

> Can the endpoint compression be defined as
> \[
> C_K:\ell^2(\text{physical atoms})
> \longrightarrow
> \ell^2(V,K;\mathcal H)
> \]
> with \(K\) retained, and can the A01 one-anchor class-sum operator act
> block-diagonally in \(K\) while still reproducing the original
> \(\sum_{p,t}W_p(t)^2\) target?

If yes, the supposed “aggregation over many exact \(t\)” in the older C01
checkpoint is artificial: the target already square-sums \(t\), and
fixed-\((V,K)\) reverse fibres are subpower.

If no, the first precise map that collapses \(K\) must be exhibited; that
map is then the genuine remaining source of fan-load coherence.

This audit is higher priority than further positive counting.

No global STATUS.md or HANDOFF.md edit is made.
