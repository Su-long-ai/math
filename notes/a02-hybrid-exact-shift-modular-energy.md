# A02 — hybrid exact-shift / assigned-prime residue energy reaches \(n^{-2}\)

**Status: PROVED weighted energy theorem; the \(\beta=0\) signed evaluation remains OPEN.**

The fully modular three-code incidence theorem reached only an
\(n^{-1}\)-scale normalized physical energy.  Retaining the exact outer
pair-score shift \(\tau\) recovers the missing full factor.

## 1. Exact-shift degree bound

Fix one genuine first prime \(p\) and one exact scalar level \(t\).  Let
\(\mathcal R_{p,t}\) be the corresponding record family.

For a record

\[
r=(U,V),
\qquad
T(U)-T(V)=t,
\]

and a fixed exact integer \(\tau\), a target record

\[
r'=(U',V')
\]

with

\[
T(U')-T(U)=\tau
\]

must satisfy

\[
T(U')=T(U)+\tau,
\]

\[
T(V')=T(V)+\tau.
\]

The uniform binary cubic two-sum theorem gives \(M^{o(1)}\) ordered pair
representations of each prescribed attained cubic sum.

Hence, uniformly in \(r,\tau,p,t\),

\[
\boxed{
\deg_\tau(r)
:=
\#\{r'\in\mathcal R_{p,t}:
T(U')-T(U)=\tau\}
\ll_{P,\eta}M^\eta.
}
\tag{1}
\]

In particular, if \(m=|\mathcal R_{p,t}|\),

\[
\#\{(r,r'):\Delta T=\tau\}
\ll M^\eta m.
\tag{2}
\]

This is independent of any centered label.

## 2. A weighted graph lemma

Let the records in one cell carry complex coefficients \(a_r\) with positive
majorants

\[
|a_r|\le b_r\le\beta,
\qquad
\mu=\sum_r b_r.
\tag{3}
\]

Let \(\rho(r,r')\) be **any** additional label.  It may be the assigned-prime
residue

\[
W_\square(r,r')\bmod p.
\]

Define

\[
\nu(\tau,\rho)
=
\sum_{\substack{r,r'\\
\Delta T=\tau\\
\rho(r,r')=\rho}}
a_r\overline{a_{r'}}.
\tag{4}
\]

From (1), for fixed \((\tau,\rho)\),

\[
\begin{aligned}
|\nu(\tau,\rho)|
&\le
\sum_r b_r
\sum_{\substack{r':\Delta T=\tau\\\rho(r,r')=\rho}}b_{r'}\\
&\le
M^\eta\beta\mu.
\end{aligned}
\tag{5}
\]

Also

\[
\sum_{\tau,\rho}|\nu(\tau,\rho)|
\le
\left(\sum_r b_r\right)^2
=
\mu^2.
\tag{6}
\]

Therefore

\[
\boxed{
\sum_{\tau,\rho}
|\nu(\tau,\rho)|^2
\ll
M^\eta\beta\mu^3.
}
\tag{7}
\]

No structure of the secondary label \(\rho\) is required.

## 3. Apply the genuine row-normalized atom scale

For the first-prime conditional walk, every output record has positive base
atom at most

\[
\boxed{\beta=n^{-2}.}
\tag{8}
\]

Thus in one exact \((p,t)\) cell,

\[
\boxed{
\sum_{\tau,\rho}
|\nu_{p,t}(\tau,\rho)|^2
\ll
M^\eta n^{-2}\mu_{p,t}^3.
}
\tag{9}
\]

Now sum over the exact scalar levels for one fixed prime.  The retained
positive base mass satisfies

\[
\sum_t\mu_{p,t}\le1.
\tag{10}
\]

Since the masses are nonnegative,

\[
\sum_t\mu_{p,t}^3
\le
\left(\sum_t\mu_{p,t}\right)^3
\le1.
\]

Consequently, for **any** secondary label and in particular

\[
\rho=W_\square\bmod p,
\]

one has the per-prime hybrid energy bound

\[
\boxed{
\sum_{t,\tau,\rho}
|\nu_{p,t}(\tau,\rho)|^2
\ll_{P,\eta}
M^\eta n^{-2}.
}
\tag{11}
\]

This recovers exactly the full factor of \(n\) missing from the completely
modular \((\Delta C,W_\square)\) energy.

## 4. Hybrid Fourier--Mellin form

For a multiplicative character \(\chi\) modulo \(p\), define

\[
\mathcal H_{p,t,\chi}(\beta)
=
\sum_{\tau\in\mathbf Z}
\sum_{\rho\in\mathbf F_p^\times}
\nu_{p,t}(\tau,\rho)
\chi(\rho)
e(\beta\tau).
\tag{12}
\]

Parseval in the exact integer frequency \(\tau\) and multiplicative
Plancherel in \(\rho\) give

\[
\boxed{
\sum_t
\int_{\mathbb T}
\sum_{\chi}
|\mathcal H_{p,t,\chi}(\beta)|^2\,d\beta
=
(p-1)
\sum_{t,\tau,\rho\ne0}
|\nu_{p,t}(\tau,\rho)|^2.
}
\tag{13}
\]

Hence

\[
\boxed{
\sum_t
\int_{\mathbb T}
\sum_{\chi}
|\mathcal H_{p,t,\chi}(\beta)|^2\,d\beta
\ll
M^\eta\,\frac p{n^2}.
}
\tag{14}
\]

At the genuine first-prime scale

\[
p=n^{2+o(1)},
\]

the total hybrid Fourier--Mellin \(L^2\) mass is only

\[
n^{o(1)}.
\]

This is the correct row-normalized scale.

## 5. Why this still does not by itself close the scalar eighth

The same-level signed coefficient is obtained by summing the switch
contributions over all exact \(\tau\) with **no auxiliary phase**.  In the
hybrid transform (12), that is the special point

\[
\beta=0.
\]

An \(L^2(d\beta)\) estimate such as (14) does not control one specified
point.  The exact \(-\tau,+\tau\) phases in the outer/inner weight factors
cancel term by term in the original same-level product.

Therefore it would be incorrect to claim that (11) alone proves cancellation
at \(\beta=0\).

The residual signed problem is now extremely precise:

\[
\boxed{
\text{transfer the hybrid }L^2\text{ saving to the physical }
\beta=0\text{ evaluation.}
}
\tag{15}
\]

This requires genuine oscillation in the actual complex weights, a
many-prime averaging principle, or a structural theorem showing that
coherence at \(\beta=0\) forces a paid shared-root/row-alignment branch.

## 6. Relation to the earlier \(n^{-1}\) barrier

The fully modular three-code theorem grouped all exact shifts with the same

\[
\tau\bmod p.
\]

That folding loses the degree bound (1) and only yields physical energy
\(n^{-1+o(1)}\).

Equation (11) shows that there is no intrinsic one-power deficit in the
physical arithmetic.  The deficit is entirely caused by collapsing the exact
Fourier shift before the signed argument has used it.

Thus future A01/A02 work should preserve exact \(\tau\) until the final
signed step.
