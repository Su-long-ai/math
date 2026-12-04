# Adversarial verifier — the Ceva sign block is an exact Paley-triangle trace

**Status:** exact reduction. The one-dimensional \(PGL_2\) sign obstruction is equivalent, on an affine Cayley chart, to one explicit trilinear Jacobsthal/Paley matrix form. No square-root estimate is claimed here.

This sharpens
\`adversarial-verifier-ceva-sign-mode-p-barrier.md\`.

Let
\[
\chi=\chi_2
\]
be the quadratic character of \(\mathbf F_p\), extended by
\[
\chi(0)=0.
\]

Define the Jacobsthal matrix
\[
\boxed{
H_{ab}=\chi(a-b),
\qquad
a,b\in\mathbf F_p.
}
\tag{1}
\]

For functions
\[
f,g,h:\mathbf F_p\to\mathbf C
\]
put
\[
D_f=\operatorname{diag}(f(a)),
\]
and similarly for \(g,h\).

---

## 1. Exact affine sign tensor

On three pairwise distinct finite Cayley labels
\[
a,b,c,
\]
the \(PGL_2\) sign character from the previous checkpoint is, up to the fixed reference scalar,
\[
\chi\!\bigl((a-b)(b-c)(c-a)\bigr).
\]

Therefore the finite-chart sign coefficient is
\[
\boxed{
\mathfrak T(f,g,h)
=
\sum_{a,b,c}
f(a)g(b)h(c)
\chi(a-b)\chi(b-c)\chi(c-a).
}
\tag{2}
\]

The diagonal terms vanish automatically because \(\chi(0)=0\).

---

## 2. Exact matrix trace identity

Expand
\[
\operatorname{tr}(D_fHD_gHD_hH).
\]

The trace is
\[
\sum_{a,b,c}
f(a)H_{ab}
g(b)H_{bc}
h(c)H_{ca}.
\]

Hence
\[
\boxed{
\mathfrak T(f,g,h)
=
\operatorname{tr}(D_fHD_gHD_hH).
}
\tag{3}
\]

No representation theory remains in this lane.

The usual Jacobsthal identity is
\[
\boxed{
HH^\ast=pI-J,
}
\tag{4}
\]
where \(J\) is the all-ones matrix.

Thus every single Paley edge transform has exact nonconstant singular scale
\[
\sqrt p.
\]

The difficulty is entirely the **threefold noncommutative product** in (3).

---

## 3. One-coordinate contraction

Fix \(h\).

Define
\[
M_h(a,b)
=
H_{ab}
\sum_c
h(c)H_{bc}H_{ca}.
\tag{5}
\]

Then
\[
\boxed{
\mathfrak T(f,g,h)
=
\langle f,M_h g\rangle
}
\tag{6}
\]
up to the harmless conjugation convention for complex bilinear versus sesquilinear pairing.

Equivalently, for every \(c\) put
\[
D_c(a)=\chi(a-c).
\]
Then
\[
\boxed{
M_h
=
\pm\sum_c h(c)D_cHD_c,
}
\tag{7}
\]
where the fixed sign is \(\chi(-1)\) and has no norm effect.

So the clean square-root target is
\[
\boxed{
\|M_h\|_{2\to2}
\stackrel{?}{\ll}
\sqrt p\,\|h\|_2.
}
\tag{8}
\]

If (8) holds uniformly, then
\[
\boxed{
|\mathfrak T(f,g,h)|
\ll
\sqrt p\,
\|f\|_2\|g\|_2\|h\|_2.
}
\tag{9}
\]

This would pay the exact one-dimensional sign block of the centered Ceva operator on product functions.

---

## 4. Why separate Paley norms do not prove (8)

From (7),
\[
\|D_cHD_c\|_{2\to2}\le\sqrt p.
\]

Triangle inequality gives only
\[
\|M_h\|
\le
\sqrt p\,\|h\|_1
\le
p\,\|h\|_2,
\tag{10}
\]
losing one factor \(\sqrt p\).

Likewise separate Hilbert--Schmidt / Parseval estimates only see
\[
\sum_c\|D_cHD_c v\|_2^2
\asymp
p^2\|v\|_2^2
\]
on the large subspace.

So the desired gain is not a second application of the ordinary Paley graph spectrum. It is a genuine **trilinear correlation theorem** for the family of conjugated Jacobsthal matrices.

---

## 5. Exact translation-invariant bilinear form

Define
\[
B(f,g)(c)
=
\sum_{a,b}
f(a)g(b)
\chi\!\bigl((a-b)(b-c)(c-a)\bigr).
\tag{11}
\]

Then
\[
\mathfrak T(f,g,h)
=
\sum_c h(c)B(f,g)(c).
\]

Thus (9) is equivalent to
\[
\boxed{
\|B(f,g)\|_2
\ll
\sqrt p\,
\|f\|_2\|g\|_2.
}
\tag{12}
\]

After translating
\[
u=a-c,\qquad v=b-c,
\]
the kernel becomes
\[
\chi\!\bigl(uv(u-v)\bigr),
\tag{13}
\]
so (12) is a translation-invariant finite-field bilinear multiplier problem.

This is the correct point of contact with external finite-field bilinear technology.

---

## 6. Fourier symbol and why a one-line Weil bound is still insufficient

Let
\[
K(u,v)=\chi\!\bigl(uv(u-v)\bigr)
\]
and let
\[
m(\xi,\eta)
=
\sum_{u,v}
K(u,v)e_p(\xi u+\eta v).
\tag{14}
\]

Using
\[
v=tu
\]
away from the zero lanes,
\[
m(\xi,\eta)
=
\tau(\chi)
\sum_t
\chi\!\bigl(t(1-t)(\xi+\eta t)\bigr),
\tag{15}
\]
up to fixed sign conventions.

The inner sum is a cubic quadratic-character sum and therefore has the expected \(O(\sqrt p)\) Weil scale generically; since
\[
|\tau(\chi)|=\sqrt p,
\]
the pointwise symbol scale is only
\[
|m(\xi,\eta)|=O(p).
\tag{16}
\]

A pointwise symbol bound therefore does **not** yield (12); it still loses a \(\sqrt p\) after the bilinear convolution.

Any proof must retain oscillation of the cubic character trace across the frequency ratio.

---

## 7. Relation to the switch-weighted C4 contraction

In the six-frequency C4 factorization, the star sign coefficient is exactly of the form
\[
\mathfrak T(
f_{01}^{\alpha,\beta},
f_{02}^{\alpha,\beta},
f_{03}^{\alpha,\beta}
),
\tag{17}
\]
and the companion sign coefficient has the analogous form in
\[
(g_{12},g_{13},g_{23}).
\]

The switch majorant specialization gives
\[
\widehat W_i(\alpha_i)
=
\frac{|S(\alpha_i)|^4}{U}
\ge0.
\tag{18}
\]

Thus the \(\alpha_i\)-weights supply **no sign cancellation by themselves**.

A sign-block proof must use one of:

1. a genuine Paley-triangle bound such as (9);
2. a stronger restricted version using the exact-score origin of the six edge functions;
3. an arithmetic inverse showing that near-extremizers of (9) force an already-paid C4 carrier.

---

## 8. Existing external results do not directly close (12)

Recent finite-field bilinear work proves nontrivial \(L^2\times L^2\to L^2\) estimates for specific Gauss-sum multipliers by repeated Cauchy--Schwarz plus high-dimensional exponential-sum input.

That methodology is relevant, but its kernel is not (13), so it cannot be cited as (12) without a new reduction.

Likewise general quasirandomness of polynomial-character hypergraphs controls unweighted/set discrepancy, not the precise weighted \(L^2\) tensor norm (9).

Therefore this checkpoint treats (12) as a new explicit theorem target rather than an already-known black box.

---

## 9. Numerical adversarial stress

The regression
\[
\texttt{experiments/adversarial\_verifier\_paley\_triangle\_stress.py}
\]
performs deterministic alternating maximization of the real trilinear form for a fixed list of primes.

It is **not a proof** and is intentionally excluded from every theorem above.

Across the tested primes through \(233\), no ratio
\[
\frac{|\mathfrak T(f,g,h)|}
{\sqrt p\,\|f\|_2\|g\|_2\|h\|_2}
\]
above \(4\) was found.

This supports (9) as a plausible target while still leaving room for a genuine large-prime counterexample.

---

## 10. Verifier consequence

The first \(p\)-saturating Ceva representation is now reduced to one concrete object:
\[
\boxed{
\mathfrak T(f,g,h)
=
\operatorname{tr}(D_fHD_gHD_hH).
}
\]

A future claim that “the three switches kill the sign representation” should be accepted only if it proves a bound on this exact trace (or a stronger physical restricted version).

Principal subtraction, positivity of the switch weights, and three separate Paley \(\sqrt p\)-norms are insufficient.
