# C08 normalization audit — carry Fourier removes exact-level copy for the linear projector, but does not diagonalize a later four-state square

**Status: PROVED scope correction / sharp Hilbert no-go. Scalar eighth remains OPEN.**

C05 checkpoint 06 proves an important and correct placement lemma:

\[
\mathbf 1_{\{T_1=T_2\}}
=
\int_0^1 e(\theta(T_1-T_2))\,d\theta
\]

factorizes into opposite crossed-carry gauges, and the carry phase is a
diagonal unitary on each B09 one-transition operator.  Therefore the
**linear equal-level projector** can be inserted before the paired B09
transform without copying endpoints into exact-\(T\) slices.

C02 has now proved a much stronger theorem at one genuine exact level \(t\):
for typical critical primes, the nonzero four-state energy
\[
\mathcal E_t(G,G')
\]
is already at target scale.

The two facts do **not** by themselves imply the corresponding global
all-\(t\) four-state bound.

The reason is exact:

> a unitary Fourier representation of the equality projector does not make
> the exact-level pieces orthogonal after one forms a second quadratic /
> Hilbert--Schmidt square.

In the abstract Hilbert model below, every fixed-level block has unit energy,
the carry-Fourier equality projector is exact, yet the untrimmed quadratic
energy is larger than the sum of fixed-level energies by a factor equal to
the number of active levels.

Therefore C02's fixed-\(t\) theorem can be inserted globally only after an
additional identity proves that the scalar lower requires the
**level-diagonal square**
\[
\sum_t \mathcal E_t,
\]
or after a separate signed/orthogonal argument controls the cross-level
terms \(t\ne t'\).

This is exactly the proof-order issue identified by the current C03 owner
routing.

---

## 1. Abstract exact-level decomposition

Let
\[
\mathcal H
\]
be a Hilbert space and let
\[
x_T\in\mathcal H,
\qquad
T\in\mathcal T
\]
be the coefficient vector attached to exact level \(T\).

The positive equal-level covariance operator has the standard form
\[
\boxed{
K
=
\sum_{T\in\mathcal T}
x_T\otimes x_T^\ast.
}
\tag{1}
\]

This is already a genuine exact-level partition at the **linear operator**
level.

For one level,
\[
K_T=x_T\otimes x_T^\ast,
\]
so
\[
\boxed{
\|K_T\|_{HS}^2
=
\|x_T\|^4.
}
\tag{2}
\]

Hence the level-diagonal four-state quantity is
\[
\boxed{
E_{\rm diag}
=
\sum_T \|x_T\|^4.
}
\tag{3}
\]

But the square of the untrimmed operator is
\[
\begin{aligned}
E_{\rm global}
&=
\|K\|_{HS}^2\\
&=
\sum_{T,T'}
\left|
\langle x_T,x_{T'}\rangle
\right|^2.
\end{aligned}
\tag{4}
\]

Thus
\[
\boxed{
E_{\rm global}
=
E_{\rm diag}
+
\sum_{T\ne T'}
|\langle x_T,x_{T'}\rangle|^2.
}
\tag{5}
\]

The cross-level terms are positive.  A per-\(T\) theorem controls only the
first term in (5).

---

## 2. Carry Fourier is exact at the linear level

Define
\[
x_\theta
=
\sum_T e(\theta T)x_T.
\tag{6}
\]

Ordinary Fourier orthogonality gives
\[
\boxed{
K
=
\int_0^1
x_\theta\otimes x_\theta^\ast
\,d\theta.
}
\tag{7}
\]

This is the abstract version of C05 checkpoint 06.

Multiplying each level coefficient by
\[
e(\theta T)
\]
is unitary, and the equality projector is represented with no exact-level
copy map.

Nothing in this checkpoint disputes (7).

---

## 3. Squaring after the integral is not the fixed-level diagonal

Taking the Hilbert--Schmidt square of (7),
\[
\begin{aligned}
\|K\|_{HS}^2
&=
\int_0^1\int_0^1
\left|
\langle x_\theta,x_\phi\rangle
\right|^2
\,d\theta\,d\phi.
\end{aligned}
\tag{8}
\]

The double integral contains all
\[
T\ne T'
\]
coherences from (4).

By contrast,
\[
\sum_T\|x_T\|^4
\]
keeps only the level diagonal.

So the formal move
\[
\boxed{
\text{“carry Parseval is legal”}
\quad\Longrightarrow\quad
\text{“apply a fixed-}T\text{ four-state bound and sum }T\text{”}
}
\tag{9}
\]
is invalid unless one proves an additional orthogonality/diagonalization
identity.

---

## 4. Sharp coherent-level extremizer

Take
\[
\mathcal H=\mathbf C e
\]
one-dimensional, with
\[
\|e\|=1,
\]
and let
\[
\mathcal T=\{0,1,\ldots,L-1\}.
\]

Set
\[
\boxed{
x_T=e
\qquad\forall T.
}
\tag{10}
\]

Then every fixed-level block has
\[
\|K_T\|_{HS}^2=1,
\]
so
\[
\boxed{
E_{\rm diag}=L.
}
\tag{11}
\]

However
\[
K
=
L\,e\otimes e^\ast,
\]
hence
\[
\boxed{
E_{\rm global}
=
L^2.
}
\tag{12}
\]

Therefore
\[
\boxed{
\frac{E_{\rm global}}{E_{\rm diag}}
=
L.
}
\tag{13}
\]

This is the full exact-level participation loss.

The equality projector remains perfectly represented by carry Fourier:
\[
x_\theta
=
D_L(\theta)e,
\]
where \(D_L\) is the Dirichlet kernel, and
\[
\int |D_L(\theta)|^2\,d\theta=L.
\]

So exact linear Parseval and maximal quadratic cross-level coherence coexist.

---

## 5. Even \(\int\|x_\theta\|^4\) is not the desired diagonal

In the same example,
\[
\int_0^1
\|x_\theta\|^4\,d\theta
=
\int_0^1|D_L(\theta)|^4\,d\theta.
\]

The exact count is
\[
\boxed{
\int_0^1|D_L(\theta)|^4\,d\theta
=
\frac{2L^3+L}{3}.
}
\tag{14}
\]

Thus replacing the global square by a one-frequency fourth moment is even
larger:
\[
\asymp L^3.
\]

So there are three genuinely different quantities:

\[
\boxed{
\sum_T\|x_T\|^4
\quad\ne\quad
\left\|\sum_Tx_Tx_T^\ast\right\|_{HS}^2
\quad\ne\quad
\int\|x_\theta\|^4\,d\theta.
}
\tag{15}
\]

A normalization proof must identify which one the scalar lower actually
contains.

---

## 6. Exact scope of C05 checkpoint 06

C05 CP06 proves the following operation is safe:

\[
\boxed{
\text{insert carry Fourier into one equal-level covariance atom}
\to
\text{apply the paired B09 transform}
\to
\text{integrate the carry frequency}.
}
\]

That removes endpoint replication from the exact-level **matching
constraint**.

It does not prove that a later auxiliary four-state energy, whose square
has already coupled two equal-level atoms, is level-diagonal.

Therefore the correct combined scope is:

- **C05 CP06:** exact-\(T\) placement is not an obstruction for the linear
  paired-B09 operator;
- **C02 fixed-\(t\) theorem:** one true level is closed on typical primes;
- **still needed:** identify the scalar lower as a sum of those
  level-diagonal energies, or control the cross-\(t\) Gram terms.

No contradiction exists between these statements.

---

## 7. Consequence for the new C02 typical-prime theorem

C02 proves, on a typical critical prime,
\[
\mathcal E_t(G,G')
\ll
n^{-2+o(1)}(GG')^{-2}
\tag{16}
\]
for every exact nonzero \(t\).

Equation (16) is a strong per-level theorem.

But a direct sum over as many as \(L\) coherent exact levels could still
cost an \(L\)-factor at the later quadratic level, as (13) shows.

Therefore:

\[
\boxed{
\text{“every exact level is target-safe”}
\not\Rightarrow
\text{“the untrimmed all-level square is target-safe”}
}
\tag{17}
\]
without an additional proof-order identity.

This is the first irrecoverable multiplicity if the scalar chain forms the
four-state square before exact-\(t\) projection.

---

## 8. Minimal sufficient next statements

Any one of the following would legally globalize the fixed-\(t\) C02
closure.

### A. Level-diagonal identity

Prove that the actual scalar lower/upper object entering the C02 four-state
argument is
\[
\boxed{
\sum_t \mathcal E_t
}
\]
with no \(t\ne t'\) cross terms.

### B. Cross-level Bessel bound

For the true physical level vectors,
\[
\boxed{
\sum_{t,t'}
|\langle x_t,x_{t'}\rangle|^2
\ll
M^{o(1)}
\sum_t\|x_t\|^4.
}
\tag{18}
\]

### C. Signed carry-frequency control

Retain the genuine carry Fourier variable through the four-state square and
prove a square-function inequality which pays the off-diagonal
\[
t\ne t'
\]
terms before positivity.

A bare carry projector identity is not enough; the proof must use the
specific physical signed kernel.

---

## 9. Verifier ledger update

- exact-level equality projector via integer carry Fourier: **PROVED / safe**;
- commutation of carry gauge with paired B09 transform: **PROVED / safe**;
- typical-prime C02 four-state closure at one fixed \(t\): **PROVED**;
- fixed-\(t\) closure \(\Rightarrow\) global all-\(t\) closure merely by
  Parseval/Fubini: **FALSE in abstract Hilbert space**;
- first remaining normalization question:
  \[
  \boxed{
  \text{does the scalar chain square before or after exact-level
  diagonalization?}
  }
  \]

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
