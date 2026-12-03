# C04 checkpoint 45 — fixed-first-voltage return fibres already have a physical one-character fourth-moment saving

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED legal one-character spectral estimate on every fixed first-voltage rooted fibre + exact \(m=5\) second-jet identification. Scalar eighth remains OPEN at quantitative placement across return-prefix fibres.

The current higher-return handoff distinguishes:

- \(m=2\): the existing genuine B04 voltage;
- \(m=5\): the second additive voltage;
- \(m=8\): the Heisenberg central return.

The concern is that \(m=5,8\) must not be assigned new Fourier projectors unless
an existing physical transform actually supplies them.

This checkpoint proves a useful replacement on every branch where the lower
return prefix has already fixed the first voltage.

Fix one physical rooted source chord \(c\), and fix one nonzero genuine
level-weighted B04 voltage
\[
\zeta=\frac{\delta}{\alpha-1}\in\mathbf F_p^\times.
\]
Let \(\mathcal L\) be any family of \(L\) live physical target chords \(d\)
with this same \(\zeta\).  Write
\[
\nu(d)=\frac{\lambda(d)}{\mu(d)}
\in\mathbf F_p^\times
\]
for the **actual single physical B09 quotient phase**.

C01's all-cross-row theorem proves
\[
\boxed{
\#\{d:\ c,\zeta,\nu(d)=q\text{ fixed}\}\le32
}
\tag{1}
\]
geometrically, uniformly over all target rows and crossed residues.

Therefore the already-existing multiplicative character alone satisfies the
weighted fourth-moment bound

\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\left|
\sum_{d\in\mathcal L}
a_d\,\chi(\nu(d))
\right|^4
\le
32\,L
\left(\sum_{d\in\mathcal L}|a_d|^2\right)^2.
}
\tag{2}
\]

With exact integer/record decorations restored, \(32\) becomes only
\(M^{o(1)}\).

No additive Fourier variable is inserted in (2).  The voltage \(\zeta\) is
already fixed by the physical return-prefix slice, and the average is only
over the one Mellin character already present in the scalar B09 kernel.

Thus a fixed-first-voltage return fibre of size \(L\) automatically gains
\(L^{-1+o(1)}\) in fourth moment relative to coherent positive summation.

This gives a legal spectral contribution on every \(m>2\) prefix branch,
even before the new higher-return coordinate is assigned any harmonic
meaning.

---

## 1. Character fourth moment as multiplicative correlation energy

For
\[
q\in\mathbf F_p^\times
\]
define the phase-cell coefficient
\[
f(q)
=
\sum_{\substack{d\in\mathcal L\\ \nu(d)=q}}
a_d.
\tag{3}
\]

Then
\[
\sum_{d\in\mathcal L}a_d\chi(\nu(d))
=
\sum_q f(q)\chi(q).
\]

Normalized multiplicative character orthogonality gives
\[
\boxed{
\frac1{p-1}
\sum_\chi
\left|
\sum_qf(q)\chi(q)
\right|^4
=
\|f*\widetilde f\|_{\ell^2(\mathbf F_p^\times)}^2,
}
\tag{4}
\]
where
\[
\widetilde f(q)=\overline{f(q^{-1})}
\]
up to the harmless convention for left/right multiplicative convolution.

Young's inequality yields
\[
\|f*\widetilde f\|_2^2
\le
\|f\|_1^2\|f\|_2^2.
\tag{5}
\]

---

## 2. Use the all-boundary 32-fibre

From (1), each phase cell contains at most 32 geometric targets.  Hence
Cauchy inside one cell gives
\[
|f(q)|^2
\le
32
\sum_{\nu(d)=q}|a_d|^2.
\]
Summing,
\[
\boxed{
\|f\|_2^2
\le
32\sum_d|a_d|^2.
}
\tag{6}
\]

Also
\[
\|f\|_1
\le
\sum_d|a_d|
\le
L^{1/2}
\left(\sum_d|a_d|^2\right)^{1/2}.
\tag{7}
\]

Substitute (6)--(7) into (5):
\[
\|f*\widetilde f\|_2^2
\le
32L
\left(\sum_d|a_d|^2\right)^2.
\]
Together with (4), this proves (2).

The proof accepts arbitrary complex coefficients \(a_d\).  Exact lifts,
row weights, A02/B03 labels and finite role/orientation data may be frozen or
carried in the coefficient before this scalar one-port estimate.

---

## 3. Quantitative gain

Without the physical character,
\[
\left|\sum_da_d\right|^4
\le
L^2
\left(\sum_d|a_d|^2\right)^2.
\tag{8}
\]

Equation (2) improves the coefficient \(L^2\) to \(32L\).  Hence the true
single-character fourth moment has relative gain
\[
\boxed{
L^{-1+o(1)}.
}
\tag{9}
\]

For a near-quadratic fixed-voltage rooted fibre
\[
L=n^{2-\varepsilon-o(1)},
\]
this is
\[
n^{-2+\varepsilon+o(1)},
\]
the same first-prime scale as \(p^{-1}\) up to the dyadic slack.

For a smaller return-prefix fibre, (9) records the exact remaining exponent;
no nonexistent second projector is being used to improve it.

---

## 4. Why this applies precisely to \(m>2\)

For one physical all-unity edge,
\[
c_2
=
9a^2\,t\,\frac rh.
\]
Modulo the retained good first prime,
\[
t\equiv\delta,
\qquad
\frac rh=\frac1{\alpha-1},
\]
so
\[
\boxed{
c_2
\equiv
9a^2\zeta
\pmod p.
}
\tag{10}
\]

The scalar
\[
9a^2
\]
is a unit on the retained prime pool.

Therefore any return-prefix family on which the lower coefficient
\[
c_2
\]
is common is automatically a family with one fixed physical level-weighted
voltage \(\zeta\).

That is exactly the defining situation whenever the first differing return
order satisfies
\[
m>2.
\]

Thus (2) is a legal spectral estimate on every \(m=5,8,\ldots\) return-prefix
branch.

No higher-return Fourier coordinate is needed merely to obtain (9).

---

## 5. Exact \(m=5\) physical identification

The second additive all-unity coordinate is
\[
E(e)=c_5(e)+c_2(e)^2.
\]

C01's exact edge expansion gives
\[
c_2
=
9a^2t\,\frac rh,
\tag{11}
\]
and
\[
E
=
-81a^4t^2\,
\frac{jr(A+B-C-D)}{h^3}.
\tag{12}
\]

Define the projective second-jet shape
\[
\boxed{
\xi(e)
=
\frac{j(A+B-C-D)}{h^2}.
}
\tag{13}
\]

Then (11)--(12) give the exact factorization
\[
\boxed{
E(e)
=
c_2(e)\,
\Xi(e),
\qquad
\Xi(e)
=
-9a^2t\,\xi(e).
}
\tag{14}
\]

So the \(m=5\) coordinate is not an abstract Laurent decoration:

\[
\boxed{
\text{second additive voltage}
=
\text{first physical voltage}
\times
\text{projective second-jet shape}.
}
\]

In B04 shape coordinates
\[
B=\alpha-1,
\qquad
L=\frac{B_{\rm root}-D}{r},
\]
one has
\[
\boxed{
\xi
=
\frac{\alpha(\alpha-1+2L)}{(\alpha-1)^2}.
}
\tag{15}
\]

The already-proved Jacobi/second-jet colour
\[
(\rho,\xi),
\qquad
\rho=\alpha-\alpha^{-1},
\]
recovers the exact switch shape \((\alpha,L)\) with fibre at most two and is
a legal rooted \(M^{o(1)}\)-fibre conflict colour.

Hence on a fixed-\(c_2\) branch,
\[
E_j-E_i
=
c_2(\Xi_j-\Xi_i).
\tag{16}
\]

In particular an \(m=5\) return-Sidon family is exactly Sidon in a genuine
physical projective second-jet coordinate after one fixed nonzero scalar
rescaling.

This identification supplies deterministic arithmetic typing; equation (2)
supplies the currently legal signed estimate.

---

## 6. What this closes and what it does not

Closed:

- \(m>2\) does not become spectrally invisible merely because no new
  additive projector is available;
- every fixed-first-voltage rooted fibre already has a true one-character
  \(L^{-1+o(1)}\) fourth-moment gain;
- \(m=5\) is physically the projective second-jet direction, not a formal
  untyped coefficient.

Not yet closed:

- if the return-prefix fibre has only
  \[
  L=n^\eta
  \]
  with small \(\eta\), the gain in (9) is only \(n^{-\eta}\);
- converting the entire critical book into sufficiently large fixed-\(c_2\)
  fibres or combining the complementary broad-\(c_2\) branch with the
  already-legal \(m=2\) voltage transform remains a quantitative placement
  problem;
- \(m=8\) still needs either an analogous legal use of the Heisenberg
  central coordinate or a proof that (2) plus the return-prefix size already
  reaches the required exponent.

The next useful theorem is therefore an **energy-size dichotomy across the
first-voltage partition** of the critical rooted book: broad first-voltage
support should be paid by the existing \(m=2\) transform, while any
concentrated cell receives the character saving (2).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
