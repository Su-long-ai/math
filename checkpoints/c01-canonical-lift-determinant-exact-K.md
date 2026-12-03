# C01 checkpoint 08 — the canonical two-lift determinant is exactly the B09 quotient lift

**Status: PROVED exact interface + corrected fixed-inner fibre theorem. Scalar eighth remains OPEN.**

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

The key interface is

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

## 3. Correct fixed-inner fibre: retain the canonical slope \(a\)

Specialize to the C01 alternate fan and fix the compressed physical inner
pair
\[
V_0=(y,z).
\tag{12}
\]
Here \(z\) is the first endpoint of the second original chord, so
\[
j'=z-w.
\]

Fix the **canonical exact-line data**
\[
(a,A_0,B_0,K).
\tag{13}
\]
The slope \(a\) is essential in this statement.

For fixed \(y\), define the cubic divided-difference polynomial
\[
Q_y(j)=P[y+j,y].
\tag{14}
\]
For a cubic
\[
P(X)=c_3X^3+c_2X^2+c_1X+c_0,\qquad c_3\ne0,
\]
this is
\[
Q_y(j)
=
c_3(j^2+3yj+3y^2)+c_2(j+2y)+c_1,
\tag{15}
\]
a genuine quadratic in \(j\).

From (3),
\[
j=a j'+pA_0.
\tag{16}
\]
Equation (7) therefore becomes
\[
\boxed{
K
=
A_0Q_y(a j'+pA_0)-B_0j'.
}
\tag{17}
\]

If \(A_0\ne0\), the right side is a genuine quadratic in \(j'\): its
leading coefficient is
\[
A_0c_3a^2\ne0.
\]
Hence (17) has at most two integer solutions \(j'\).

If \(A_0=0\), then \(K\ne0\) forces \(B_0\ne0\), and (17) gives
\[
j'=-K/B_0,
\]
so there is at most one solution.

Therefore
\[
\boxed{
\#\{j':V_0,a,A_0,B_0,K\text{ fixed}\}\le2.
}
\tag{18}
\]

Once \(j'\) is fixed,
\[
w=z-j',
\]
and (16) fixes \(j\), hence
\[
x=y+j.
\]
Thus, after the finite role/orientation choices,
\[
\boxed{
\#\{\text{physical transitions with fixed }
(V_0,a,A_0,B_0,K)\}
=O(1).
}
\tag{19}
\]

Under the looser residue-to-physical-lift convention at
\(M/p=n^{o(1)}\), replace \(O(1)\) by \(M^{o(1)}\).

---

## 4. One canonical exact line forces exact-\(K\) spread

Keep
\[
V_0,\ a,\ A_0,\ B_0
\]
fixed but allow the fan to vary.

Equation (17) shows that the map
\[
j'\longmapsto K
\]
has fibres of size at most two. Hence a family of \(R\) physical
transitions on one fixed canonical exact line \((a,A_0,B_0)\) realizes
\[
\boxed{
\gg R\,M^{-o(1)}
}
\tag{20}
\]
distinct exact quotient lifts
\[
K=t/p.
\]

This is important because \(K\) is already a legitimate B09 direct-sum
coordinate. A large fixed-line family cannot remain coherent inside one
B09 \(K\)-slice.

The A08.17 matching remains compatible: its large exact-line family moves
the physical anchor/inner data, while (20) fixes the C01 compressed inner
pair.

---

## 5. Refined phase / canonical-line / exact-\(K\) trichotomy

Checkpoint 07 proved that a fixed-inner fan is linearly rich in either

- cofactor phases \(\lambda=a-a^{-1}\), or
- canonical lift differences \(A_1-A_0=j'\).

The determinant identity refines the second alternative.

For a fixed-inner family of \(R\) records, one of the following must carry
\(R\,M^{-o(1)}\) scale:

1. **phase spread:** many values of \(a\), hence many
   \(\lambda=a-a^{-1}\) up to two-to-one fibres;
2. **canonical-line spread:** many triples
   \[
   (a,A_0,B_0);
   \]
3. **exact-\(K\) spread:** after restricting to one/few canonical lines,
   (20) forces many values of
   \[
   K=t/p.
   \]

This trichotomy has no arbitrary direction choice: all labels are the
canonical C04 labels of the physical transition.

---

## 6. Operator consequence and the next audit

This checkpoint does **not** by itself prove that exact-\(K\) spread gives
a scalar saving. One must verify where the C01 compression map is allowed
to retain \(K\) (equivalently exact \(t=pK\)) as an output Hilbert
coordinate before the A01 class-sum map is applied.

The next exact question is:

> Can the endpoint compression be defined as
> \[
> C_K:\ell^2(\text{physical atoms})
> \longrightarrow
> \ell^2(V,K;\mathcal H)
> \]
> with \(K\) retained, and can the A01 one-anchor class-sum operator act
> block-diagonally in \(K\) while still reproducing the original
> \(\sum_{p,t}W_p(t)^2\) target?

If yes, the old “aggregation over many exact \(t\)” obstruction is
artificial: the target already square-sums \(t\), and
fixed-\((V,a,A_0,B_0,K)\) reverse fibres are subpower.

If no, the first precise map that collapses \(K\) must be exhibited; that
map is then the genuine remaining source of fan-load coherence.

This audit is higher priority than further positive counting.

No global STATUS.md or HANDOFF.md edit is made.
