# C08 checkpoint — literal graph voltage separates the exact-lift witness, but is not a free scalar \(\beta\) coordinate

**Status: PROVED placement distinction. Scalar eighth remains OPEN.**

C08's latest physical no-go shows that the following local covariance-edge data can all be identical while the exact outer score shift changes from \(+\Lambda p\) to \(-\Lambda p\):

- the modular score shift \(\tau\);
- the native A03 product \(W_\square\);
- the individual record Jacobi colours \(\Omega/g\);
- the complete two-opposite B09 phase package
  \[
  (\lambda_+,\mu_+,\theta_+;\lambda_-,\mu_-,\theta_-).
  \]

Thus none of those local phases is the missing exact-shift Fourier variable
\(\beta\).

The literal C04/B04 **graph voltage**
\[
H_{\rm gr}
\]
behaves differently: on the same fully physical witness it changes sign and therefore distinguishes the two exact lifts.

However this does **not** mean that \(H_{\rm gr}\) supplies a free replacement for \(\beta\) in the original fixed-\(t\) scalar coefficient.

The repository's voltage-placement audit proves that the Fourier normalization in \(H_{\rm gr}\) is legitimate only after one has already entered a genuine signed two-port / closed-word carrier, or has already selected a genuine physical \(H_{\rm gr}=H_*\) subcarrier from the original word measure. An arbitrary single endpoint-disjoint covariance atom has no identity
\[
H_{\rm gr}=0
\]
and no pre-existing \(p^{-1}\) graph-voltage projector.

Therefore the exact role of graph voltage is now:

\[
\boxed{
\text{it can resolve the C08 exact-lift witness **after** structural two-port/path extraction,}
}
\]

but

\[
\boxed{
\text{it cannot be inserted before that extraction as an auxiliary scalar Fourier coordinate.}
}
\]

This cleanly separates the remaining problem into an **inverse/extraction step** followed by an already-typed graph-voltage operator estimate.

---

## 1. The physical paired-B09 blindness fixture

Use the same fixture from
\`c08-a01-gamma-chi-exact-shift-blindness.md\`:
\[
P(X)=X^3,\qquad p=47,
\]
\[
q=(2,44,6,31),
\qquad
d=(7,21,46,37).
\]

Both records have exact level
\[
t=-55601=-1183p,
\]
with original rows
\[
g=35,\qquad h=12.
\]

The covariance orientation \(q\to d\) has
\[
\Delta T=21197=451p,
\]
while \(d\to q\) has
\[
\Delta T=-21197=-451p.
\]

Yet both orientations have
\[
(\tau,W_\square)=(0,17)
\]
and the complete opposite-B09 package
\[
(\lambda_+,\mu_+,\theta_+;\lambda_-,\mu_-,\theta_-)
=
(28,31,10;14,24,28).
\]

So all previously tested local modular phase data are exact-lift blind.

---

## 2. Literal graph voltage

For a source conditional record
\[
q=((x,y),(z,w_0))
\]
in row \(g\), and a target conditional record
\[
d=((a,b),(c,d_0))
\]
in row \(h\), use the literal signed graph voltage from the integrated C04 ledger:
\[
W_1(q,d)
=
\frac{(a-x)(g-h)}
{(x-y)-(a-b)},
\]
\[
W_2(q,d)
=
\frac{(c-z)(g-h)}
{(z-w_0)-(c-d_0)},
\]
\[
\boxed{
H_{\rm gr}(q,d)=W_1(q,d)-W_2(q,d).
}
\tag{1}
\]

On the clean finite-voltage chart all denominators are nonzero.

For the fixture,
\[
W_1(q,d)=11,\qquad W_2(q,d)=31,
\]
so
\[
\boxed{
H_{\rm gr}(q,d)=27\pmod{47}.
}
\tag{2}
\]

Reversing source and target gives
\[
W_1(d,q)=36,\qquad W_2(d,q)=16,
\]
hence
\[
\boxed{
H_{\rm gr}(d,q)=20=-27\pmod{47}.
}
\tag{3}
\]

Thus
\[
\boxed{
H_{\rm gr}(q,d)\ne H_{\rm gr}(d,q)
}
\]
exactly when the witness changes from \(+451p\) to \(-451p\).

This matches C04 checkpoint 47's exact reversal law
\[
H_{\rm gr}(d,q)=-H_{\rm gr}(q,d).
\]

So graph voltage is a genuinely nonseparable orientation-sensitive physical observable. It is not another vertex gauge.

---

## 3. Why this still does not provide the missing scalar \(\beta\)

The physical exact-shift coefficient after fixing \(t\) is
\[
\mathcal H(\beta=0)
=
\sum_{\Delta T,c}\nu(\Delta T,c)\chi(c).
\]

The original scalar variable \(\alpha\) has already been spent imposing the same exact record level, so its two switching phases cancel.

For graph voltage there is no corresponding identity on a single covariance edge:
\[
1
\ne
\frac1p\sum_{\xi} e_p(\xi H_{\rm gr}(q,d))
\]
unless \(H_{\rm gr}(q,d)=0\).

More generally a fixed value \(H_*\) is represented by
\[
1_{\{H_{\rm gr}=H_*\}}
=
\frac1p\sum_{\xi}
e_p\bigl(\xi(H_{\rm gr}-H_*)\bigr),
\tag{4}
\]
but (4) is a **selection projector**, not an identity on the full scalar carrier.

A bare pigeonhole over \(H_*\in\mathbf F_p\) may cost a full factor \(p\), which exactly cancels the apparent \(p^{-1}\) Fourier gain.

This is precisely the normalization warning already proved in:
- \`checkpoints/c05-voltage-audit-and-graph-gap-fourier.md\`;
- \`notes/integrator-fixed-graph-voltage-native-bessel.md\`.

Hence graph voltage may not be inserted into the original \(\beta=0\) coefficient merely because it distinguishes one witness.

---

## 4. Where graph voltage is genuinely legal

There are two proved legal placements.

### 4.1 Already-selected fixed-\(H_*\) carrier

If an inverse argument has already forced a heavy genuine
\[
H_{\rm gr}=H_*
\]
subcarrier at acceptable cost, then C04 checkpoint 53 gives an absolute physical fibre for
\[
(D,W_\square,H_{\rm gr}),
\]
and the integrator fixed-\(H\) theorem upgrades the native forward Bessel to
\[
n^{-2+o(1)}
\]
on that carrier.

No new projector is charged twice.

### 4.2 Genuine closed graph word

On a real closed A05/B04 graph word, the graph gaps telescope:
\[
\sum_i \varepsilon_i r_i=0.
\]

That identity supplies a genuine additive Fourier projector before the word is contracted. The shared-character \(\times\) graph-gap transform then has a legal \(p^{-1}\) squared-energy normalization.

Again the key point is that **graph closure already exists before the Fourier transform is inserted**.

---

## 5. Consequence for the exact-shift zero mode

The C08 no-go chain now says:
\[
\boxed{
\begin{array}{c}
\text{single fixed-}t\text{ covariance edge}\\
\Downarrow\\
\alpha,\gamma,\chi,\Omega/g,\text{ paired B09 phases all fail to resolve exact }\Delta T
\end{array}
}
\]
while
\[
\boxed{
\begin{array}{c}
\text{two-port / path / closed-word carrier}\\
\Downarrow\\
H_{\rm gr}\text{ is genuinely orientation-sensitive and has a legal Fourier placement}
\end{array}
}
\]

Therefore the missing theorem is not another local phase-fibre statement.

It is an **extraction theorem**:

> Starting from a power-large physical \(\beta=0\) exact-shift coherent carrier, transfer a polynomial fraction of the original reciprocal-row weighted mass into a genuine two-port/path/closed-word object on which \(H_{\rm gr}\) is already a legal physical coordinate.

Only after that transfer may the existing fixed-\(H\) or graph-gap Bessel theorems be used.

---

## 6. Regression

The companion regression
\[
\texttt{experiments/c08\_a01\_gamma\_chi\_exact\_shift\_blindness.py}
\]
now verifies both:

1. complete paired-B09 phase blindness under the exact-lift sign reversal;
2. literal graph-voltage separation
   \[
   H_{\rm gr}=27,\ 20=-27.
   \]

Expected terminal line:
\[
\texttt{graph\_voltage\_separates\_exact\_shift\_blindness\_fixture=PASS}.
\]

---

## 7. Verifier ledger

- local native/B09 phase package resolves exact \(\Delta T\): **FALSE**;
- literal graph voltage can distinguish the current exact-lift witness: **PROVED**;
- graph-voltage \(p^{-1}\) is globally available on arbitrary covariance atoms: **FALSE**;
- fixed-\(H_*\) native Bessel after a legal carrier selection: **PROVED**;
- graph-gap/voltage Fourier on genuine closed words: **PROVED**;
- remaining bridge from scalar \(\beta=0\) excess to such a carrier: **OPEN / highest-value successor**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
