# C01 checkpoint — one rooted native product cell is a hyperbola, and its petal-petal character kernel is \(\chi^2\)-Paley

**Status: PROVED exact rooted-cell normal form and higher-order character kernel. Scalar eighth remains OPEN.**

Fix one physical center state \(q_*\) with native three-code
\[
(C_*,A_*,B_*).
\]

Fix one nonzero native difference label
\[
(\tau,c),
\qquad c\ne0.
\]

Every physical target \(r\) in this rooted cell satisfies
\[
C(r)=C_*+\tau,
\qquad
(A(r)-A_*)(B(r)-B_*)=c.
\]

Hence, writing
\[
a:=A(r)-A_*\in\mathbf F_p^\times,
\]
the target code is forced to lie on the exact hyperbola
\[
\boxed{
(C,A,B)
=
(C_*+\tau,\ A_*+a,\ B_*+c/a).
}
\tag{1}
\]

A01's fixed three-code fibre gives only \(M^{o(1)}\) physical targets for
one prescribed \(a\).

The new point is the exact induced **petal-petal** native label. For two
distinct targets with parameters \(a_i,a_j\),
\[
\boxed{
c_{ij}
:=
(A_j-A_i)(B_j-B_i)
=
-c\frac{(a_j-a_i)^2}{a_i a_j}.
}
\tag{2}
\]

Therefore, for the same actual nonprincipal multiplicative character
\(\chi\),
\[
\boxed{
\chi(c_{ij})
=
\chi(-c)\,
\overline{\chi(a_i)}\,
\overline{\chi(a_j)}\,
\chi^2(a_j-a_i).
}
\tag{3}
\]

Up to one global scalar and diagonal vertex units, the complete
petal-petal character matrix is exactly the additive convolution kernel
\[
\boxed{
K_\chi(a_i,a_j)=\chi^2(a_j-a_i).
}
\tag{4}
\]

Thus:

- if \(\chi^2\ne\mathbf1\), the complete operator norm is
  \[
  \boxed{\|K_\chi\|_{2\to2}=\sqrt p}
  \tag{5}
  \]
  by Gauss-sum Fourier diagonalization, and every physical compression
  has norm at most \(\sqrt p\);
- if \(\chi=\chi_2\) is the quadratic character, then
  \(\chi^2=1\) on nonzero differences and, after the same diagonal gauges,
  the off-diagonal kernel is constant. This is the unique nonprincipal
  algebraic rank-one exception.

So a rooted heavy native cell has a completely explicit one-dimensional
higher-order character geometry. Any future cycle/trace argument on such
a fan should use (2)--(4), rather than attempting to identify
\(W_\square\) with a crossed B09 phase.

---

## 1. Hyperbola parameterization

Let \(r\) be a target in the fixed rooted cell. Put
\[
a=A(r)-A_*,
\qquad
b=B(r)-B_*.
\]
The label condition is
\[
ab=c\ne0.
\]
Therefore
\[
a,b\ne0,
\qquad
b=c/a.
\]
This proves (1).

Fixing \(a\) fixes the full native three-code
\[
(C_*+\tau,\ A_*+a,\ B_*+c/a).
\]
The existing A01 code theorem gives only \(O_P(1)\) residue records and
\(M^{o(1)}\) physical lifts for one such code. Hence the map
\[
r\mapsto a
\]
has subpower physical multiplicity.

---

## 2. Mutual product label

Take two targets \(r_i,r_j\) with parameters \(a_i,a_j\). Their potential
differences are
\[
A_j-A_i=a_j-a_i,
\]
and
\[
B_j-B_i
=
\frac c{a_j}-\frac c{a_i}
=
-c\frac{a_j-a_i}{a_i a_j}.
\]
Multiplying,
\[
(A_j-A_i)(B_j-B_i)
=
-c\frac{(a_j-a_i)^2}{a_i a_j},
\]
which proves (2).

If \(a_i=a_j\), the two targets have the same full native code and belong
to one already-subpower code fibre. Thus, after a harmless bounded-fibre
coloring, one may work with distinct parameters.

---

## 3. Character factorization

For nonzero \(a_i,a_j,a_j-a_i\),
\[
\begin{aligned}
\chi(c_{ij})
&=
\chi(-c)
\chi((a_j-a_i)^2)
\chi((a_i a_j)^{-1})\\
&=
\chi(-c)
\chi^2(a_j-a_i)
\overline{\chi(a_i)}
\overline{\chi(a_j)}.
\end{aligned}
\]
This is (3).

Define the diagonal unitary
\[
(D_\chi f)(a)=\overline{\chi(a)}f(a).
\]
Then the petal-petal matrix is
\[
\chi(-c)\,D_\chi K_\chi D_\chi
\]
up to the orientation convention. Hence its norm is exactly the norm of
(4).

---

## 4. Nonquadratic characters: exact Gauss norm

Assume
\[
\psi:=\chi^2\ne\mathbf1.
\]
Extend \(\psi(0)=0\). The complete convolution operator is
\[
(K_\chi f)(x)
=
\sum_y\psi(y-x)f(y).
\]

The additive characters
\[
e_p(\xi x)
\]
diagonalize it. The multiplier is
\[
\widehat\psi(\xi)
=
\sum_{t\in\mathbf F_p}\psi(t)e_p(\xi t).
\]

For \(\xi=0\),
\[
\widehat\psi(0)=0.
\]
For \(\xi\ne0\), the classical Gauss-sum identity gives
\[
|\widehat\psi(\xi)|=\sqrt p.
\]
Therefore
\[
\|K_\chi\|_{2\to2}=\sqrt p.
\]

Any physical fan is a coordinate compression of the complete operator, so
its norm is at most \(\sqrt p\).

---

## 5. Quadratic character: the unique full-coherence exception

If
\[
\chi=\chi_2,
\]
then for every nonzero difference
\[
\chi^2(a_j-a_i)=1.
\]
Thus, after the diagonal vertex gauges in (3), every distinct petal pair
has the same character value
\[
\chi_2(-c).
\]

On \(m\) distinct parameters the compressed matrix is, up to a scalar and
diagonal unitaries,
\[
J_m-I_m,
\]
whose largest eigenvalue has magnitude \(m-1\).

Hence the quadratic character can support complete algebraic coherence on
a rooted native hyperbola. It cannot be discarded by a generic
nonprincipal-character argument.

This is a genuine sharp exception, not a defect of the proof.

---

## 6. Cycle form

For a cycle
\[
a_1,a_2,\ldots,a_k,a_{k+1}=a_1
\]
of distinct adjacent parameters,
\[
\prod_{i=1}^k c_{i,i+1}
=
(-c)^k
\frac{
\prod_i(a_{i+1}-a_i)^2
}{
\prod_i a_i^2
}.
\tag{6}
\]

Therefore
\[
\boxed{
\chi\!\left(\prod_i c_{i,i+1}\right)
=
\chi((-c)^k)\,
\chi^2\!\left(
\frac{\prod_i(a_{i+1}-a_i)}{\prod_i a_i}
\right).
}
\tag{7}
\]

For \(\chi_2\), the second factor is identically \(1\); for every
nonquadratic \(\chi\) it remains a genuine square-character coordinate
unless the physical mask forces an additional algebraic identity.

This is the exact cycle-level distinction needed by the current
root-private/theta routes.

---

## 7. Impact

The rooted heavy-cell inverse already forces a polynomial physical fan in
one genuine \((\tau,c)\) cell. The present theorem shows that all
higher-order interactions among its petals are controlled by one scalar
parameter \(a\) and one explicit character kernel.

It does **not** claim scalar closure:

- on a small physical subset, the trivial support norm may be smaller than
  \(\sqrt p\);
- the fixed rooted cell itself has constant character \(\chi(c)\), so
  first-order star mass has no internal cancellation;
- the quadratic character is an exact high-coherence exception.

What it does provide is a precise next split:

1. **nonquadratic \(\chi\)** — every petal-petal trace is a compressed
   \(\chi^2\)-Paley operator;
2. **quadratic \(\chi_2\)** — use separate physical structure
   (row/cofactor, exact lift, or path/cycle invariant), because the native
   hyperbola itself is character-flat.

No B09 phase substitution or extra projector is used.

No global STATUS.md or HANDOFF.md edit is made.
