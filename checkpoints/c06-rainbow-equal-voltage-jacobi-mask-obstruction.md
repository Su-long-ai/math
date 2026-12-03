# C06 checkpoint — a rainbow equal-voltage theta can align the entire Jacobi phase

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED finite-field mask obstruction. This is an abstract potential-mask model, not a cubic physical counterexample.

C01 checkpoints 14--16 reduce a polynomial equal-arm-voltage theta to a
vertex-potential model
\[
\rho(D\to C)=F(C)-F(D)=:d
\]
and the genuine one-character Jacobi kernel
\[
K(d)=\chi\!\left(R(d)\right),
\qquad
R(d)=\frac{2d+1}{d(d+1)}.
\]

Checkpoint 15 proves the **complete-field** Fourier bound
\[
\left|
\sum_{d\in\mathbf F_p}
K(d)e_p(\xi d)
\right|
\ll\sqrt p.
\]

Checkpoint 16 correctly warns that an arbitrary physical mask can destroy
that cancellation.

The present checkpoint shows that the warning remains sharp even after all
of the following theta properties are imposed simultaneously:

- common graph boundary;
- fixed arm length \(k\ge3\);
- one common arm voltage;
- internally disjoint arms;
- globally distinct edge-voltage values \(d\);
- globally distinct internal potential values if desired.

There are theta masks of linear size
\[
L\gg p
\]
on which
\[
\boxed{K(d)=1}
\]
for **every retained edge**.

Thus the Jacobi phase itself gives no cancellation on such a sparse theta
without additional cubic physical provenance.

---

## 1. The positive Jacobi phase set has density \(1/2\)

Take the quadratic character
\[
\chi=\left(\frac{\cdot}{p}\right)
\]
for an odd prime \(p>3\).

Delete the bounded singular set
\[
\mathcal Z=\{0,-1,-1/2\}.
\]

Define
\[
\boxed{
S
=
\{d\in\mathbf F_p\setminus\mathcal Z:
\chi(R(d))=1\}.
}
\tag{1}
\]

Because \(R\) is not a square in
\(\overline{\mathbf F}_p(X)\), C01 checkpoint 15 gives the complete
character bound
\[
\sum_{d\notin\mathcal Z}\chi(R(d))
=
O(\sqrt p).
\]
Therefore
\[
\boxed{
|S|
=
\frac p2+O(\sqrt p).
}
\tag{2}
\]

More generally, for every nonzero additive frequency \(\xi\),
\[
\sum_{d\in S}e_p(\xi d)
=
O(\sqrt p),
\tag{3}
\]
because
\[
1_S(d)
=
\frac12\bigl(1+\chi(R(d))\bigr)
\]
away from the bounded singular set and C01 checkpoint 15 gives the mixed
Weil bound for the second term.

So \(S\) is a dense additively pseudorandom set even though every element
has the **same Jacobi sign**.

---

## 2. Every fixed arm voltage has \(p^{k-1}\)-scale many \(S\)-representations

Fix an integer
\[
k\ge3
\]
and a target arm voltage
\[
H\in\mathbf F_p.
\]

Let
\[
N_k(H)
=
\#\{(d_1,\ldots,d_k)\in S^k:
d_1+\cdots+d_k=H\}.
\]

Fourier inversion gives
\[
N_k(H)
=
\frac1p
\sum_{\xi\in\mathbf F_p}
\widehat{1_S}(\xi)^k e_p(-\xi H).
\tag{4}
\]

The zero frequency contributes
\[
\frac{|S|^k}{p}
=
2^{-k}p^{k-1}+O_k(p^{k-3/2}).
\tag{5}
\]

For \(\xi\ne0\), (3) gives
\[
|\widehat{1_S}(\xi)|
\ll\sqrt p.
\]
Hence the total nonzero-frequency contribution is
\[
O_k(p^{k/2}).
\tag{6}
\]

Since
\[
k-1>\frac k2
\qquad(k\ge3),
\]
the main term dominates. Therefore uniformly in \(H\),
\[
\boxed{
N_k(H)
=
2^{-k}p^{k-1}
+
O_k(p^{k-3/2}+p^{k/2})
\asymp_k
p^{k-1}.
}
\tag{7}
\]

Thus every boundary voltage has a huge family of \(k\)-edge arms all of
whose individual Jacobi phases equal \(+1\).

---

## 3. Remove internal degeneracies

For one tuple
\[
\mathbf d=(d_1,\ldots,d_k),
\]
define partial sums
\[
s_j=d_1+\cdots+d_j,
\qquad
1\le j<k.
\]

Interpret the arm as the potential path
\[
0=s_0\to s_1\to\cdots\to s_{k-1}\to s_k=H.
\tag{8}
\]

To make one simple arm, exclude:

- \(s_j=0\) or \(H\);
- \(s_i=s_j\) for \(i\ne j\);
- repeated edge differences \(d_i=d_j\).

Each forbidden relation is one nontrivial linear equation in the
\(k\) variables together with the fixed total-sum equation.  Hence it cuts
at most
\[
O(p^{k-2})
\]
tuples.

There are only \(O_k(1)\) such relations, so by (7) the number of clean
tuples remains
\[
\boxed{
\asymp_k p^{k-1}.
}
\tag{9}
\]

---

## 4. Greedy extraction with globally rainbow edge differences

We now choose arms greedily.

After \(L\) arms have been selected, at most
\[
kL
\]
edge-difference values have been used.

For one forbidden edge value \(d_0\) and one position \(i\), imposing
\[
d_i=d_0
\]
together with
\[
d_1+\cdots+d_k=H
\]
leaves at most
\[
p^{k-2}
\]
tuples.

Thus all previously used edge differences forbid at most
\[
O_k(Lp^{k-2})
\tag{10}
\]
candidate tuples.

If we also require every internal potential value \(s_j\) to be globally
new across all arms, then at most \((k-1)L\) potential values are forbidden.
For one forbidden value \(z\) and one position \(j\), the two linear
conditions
\[
s_j=z,
\qquad
s_k=H
\]
again leave at most
\[
p^{k-2}
\]
tuples.

Hence global internal-potential injectivity costs only another
\[
O_k(Lp^{k-2}).
\tag{11}
\]

By (9), if
\[
L\le c_kp
\]
for a sufficiently small constant \(c_k>0\), the forbidden count
(10)--(11) is strictly smaller than the available
\(\asymp_k p^{k-1}\) clean tuple count.

Therefore the greedy procedure produces
\[
\boxed{
L\ge c_kp
}
\tag{12}
\]
arms with all of the following properties:

1. every arm joins potential boundary values \(0\) and \(H\);
2. every arm has exactly \(k\) edges;
3. arms may be realized as internally vertex-disjoint abstract graph paths;
4. every edge difference in the entire theta is distinct;
5. even all internal potential values may be taken globally distinct;
6. every edge difference lies in \(S\);
7. hence
   \[
   \boxed{\chi(R(d_e))=1}
   \]
   on every theta edge.

The arm voltage is automatically
\[
d_1+\cdots+d_k=H
\]
for every arm.

---

## 5. Consequence for the equal-voltage Jacobi route

The construction satisfies the exact graph-cohomological structure of C01
checkpoint 14:
\[
\rho_e=F(C_e)-F(D_e).
\]

It also satisfies the strongest abstract consequences of the C01 theta
refinements:

- common boundary;
- equal arm voltage;
- edge-voltage rainbow;
- no internal potential collisions.

Nevertheless the signed Jacobi kernel is identically \(+1\) on the retained
sparse support.

Therefore none of the following can imply a power-saving restricted
character sum by itself:

\[
\boxed{
\begin{array}{l}
\text{equal-voltage vertex potential},\\
\text{short fixed arm length},\\
\text{global edge-voltage injectivity},\\
\text{potential-value injectivity},\\
\text{complete-field Weil nondegeneracy of }R.
\end{array}
}
\tag{13}
\]

The complete convolution estimate is genuinely a **support theorem**, not
a phase theorem.

---

## 6. Why this does not refute the physical cubic route

The abstract theta does not impose the cubic edge equation
\[
P(A)-P(B)-P(C)+P(D)=t
\]
with roots from one \(n\)-point physical set.

It also does not impose:

- the globally injective canonical full label \((a,U,V)\);
- exact integer \(h,\Omega\);
- B03 refined turn codes;
- C02 boundary code
  \((\Delta\Psi,\Delta\Sigma,\Delta\Tau)\);
- original reciprocal row weights.

These are precisely the extra structures retained on the real A05/C01
theta.

Thus the countermodel is a route discriminator:

> any successful equal-voltage restriction theorem must use a genuinely
> cubic physical code; no argument depending only on the vertex-potential
> differences and the Jacobi kernel can work.

---

## 7. Strongest surviving successor

C06's fixed-boundary long-turn decoder proves that for fixed short arm length,
common graph boundary, one internal graph anchor, and the complete refined
B03 turn code
\[
((D_i,Q_i))_{i=1}^{k-1},
\]
the whole physical arm has only \(O_k(1)\) residue realizations.

Therefore the natural next theorem is now exact:

> prove that a fixed Jacobi-sign / fixed arm-voltage level cannot contain a
> polynomial family of **physical refined turn codes** on the A05 theta,
> unless one of the already-paid canonical-label / boundary-code
> degeneracies occurs.

The abstract construction above shows why the refined physical code is
essential and cannot be discarded after passing to \(F\)-differences.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
