# Adversarial verifier — normalization, prime scale, projection order, and fibre-to-global audit

**Branch:** research/adversarial-verifier-20261204  
**Base:** main 09a3ec5891c6b7d62dd7a1bdde0a939c9656037c  
**Audit anchors:** C02 0201998857bce39cbeebf6c1a95eca0425052bcf; C03 a8496b9b9b307f99f509f3e4d17f033cbd97fae7; C07 52086870e18d25ca42c35ea6f4e68462ca75ca81; historical C08 8cf9008dec38b0eeec3bae46df35ee963db170a0.

**Status:** several local statements survive, but the current edge-uniform Young route does **not** by itself close the scalar eighth. The main theorem remains OPEN.

This note is intentionally adversarial. It tests whether currently available local savings live on the same physical object and at the same normalization as the scalar collision lower. It does not reject a route merely because it is local; it records the exact extra interface needed to make the local theorem global.

---

## 1. The C07 boundary-retained Young theorem is correct

Let
\[
\mu_\beta(Z,Q)\ge0,\qquad \beta=(a,b)
\]
be the synthesized two-port walk measure with the ordered physical boundary retained. Put
\[
P_\beta=\|\mu_\beta\|_1,\qquad
P=\sum_\beta P_\beta,
\]
and
\[
C_\beta=\|\mu_\beta\|_2^2,\qquad
C_{\rm syn}=\sum_\beta C_\beta.
\]

For the relative label
\[
(H,\nu)=(Z-Z',QQ'^{-1}),
\]
define
\[
\rho_\beta=\mu_\beta*\widetilde{\mu_\beta}.
\]
Young gives, for every fixed boundary,
\[
\|\rho_\beta\|_2
\le P_\beta\|\mu_\beta\|_2,
\]
hence
\[
\sum_\beta\|\rho_\beta\|_2^2
\le \sum_\beta P_\beta^2 C_\beta
\le P^2C_{\rm syn}.
\tag{1}
\]

So C07's **boundary-retained** convolution theorem is valid.

The issue is not Young. The issue is the scalar object to which the saving is inserted.

---

## 2. The actual C08 collision sums the boundaries before squaring

The physical C08 joint cell is
\[
M_{H,\nu}
=
\sum_\beta \rho_\beta(H,\nu),
\]
and the collision energy is
\[
\mathcal E
=
\sum_{H,\nu}M_{H,\nu}^2
=
\left\|\sum_\beta\rho_\beta\right\|_2^2.
\tag{2}
\]

One must therefore not identify (1) with the full C08 collision.

There is, however, a lossless way to sum the boundaries which is stronger than a crude boundary-count factor. By Minkowski and then Cauchy,
\[
\begin{aligned}
\left\|\sum_\beta\rho_\beta\right\|_2
&\le
\sum_\beta P_\beta\sqrt{C_\beta}\\
&\le
\left(\sum_\beta P_\beta^2\right)^{1/2}
\left(\sum_\beta C_\beta\right)^{1/2}.
\end{aligned}
\]
Thus
\[
\boxed{
\mathcal E
\le
\Theta\,C_{\rm syn},
}
\tag{3}
\]
where
\[
\Theta:=\sum_\beta P_\beta^2
\]
is exactly the positive common-boundary word mass for the same walk carrier.

Equation (3) is the correct fibre-to-global insertion of the C07 theorem.

It also shows the limitation sharply: the walk-label collision saving and the common-boundary amplification multiply only at this positive level. They do not automatically multiply with the stronger fixed-\((H,\nu)\) cell theorem.

---

## 3. Exact exponent ledger on the edge-uniform floor

Use the current physical quantities
\[
D_t=\sum_{e\in E_t}w_e,\qquad
K_t=\sum_{e\in E_t}w_e^2,
\]
with
\[
w_{rs}=m_rm_s,\qquad m_r=N_{g(r)}^{-1}.
\]

On the critical edge-uniform scale,
\[
K_t\asymp \frac{D_t^2}{n^4}.
\tag{4}
\]

The two-port amplification has the critical scale
\[
P\asymp \frac{D_t^2}{n^2}.
\tag{5}
\]

C02 gives
\[
C_{\rm syn}\ll K_tP
\asymp
\frac{D_t^4}{n^6},
\tag{6}
\]
and the positive common-boundary carrier has
\[
\Theta\ll n^2K_t^2
\asymp
\frac{D_t^4}{n^6}.
\tag{7}
\]

Therefore the best conclusion supplied by (3) at this level is
\[
\boxed{
\mathcal E
\ll
\frac{D_t^8}{n^{12}}.
}
\tag{8}
\]

The genuine C08 collision lower is
\[
\boxed{
\mathcal E
\gg
M^{-o(1)}
\frac{D_t^8}{n^{16}}.
}
\tag{9}
\]

So the boundary-retained Young route remains four powers of \(n\) above the target.

For comparison:

- using only C07's displayed \(P^2C_{\rm syn}\) scale gives \(D_t^8/n^{10}\);
- inserting the common-boundary mass correctly via (3) gives \(D_t^8/n^{12}\);
- the stronger fixed-cell theorem
  \[
  \max_{H,\nu}M_{H,\nu}\ll M^{o(1)}K_t^2
  \]
  combined with
  \[
  \sum_{H,\nu}M_{H,\nu}=\Theta
  \]
  gives
  \[
  \boxed{
  \mathcal E
  \ll
  M^{o(1)}K_t^2\Theta
  \ll
  M^{o(1)}\frac{D_t^8}{n^{14}}.
  }
  \tag{10}
  \]

Thus (10), not (8), is the currently strongest near-terminal positive upper. It is still short by exactly
\[
n^2\asymp p.
\tag{11}
\]

**Verdict:** C07's \(p^{-1}\)-scale walk-label delocalization is real, but it occurs at the wrong layer to be counted as the missing final \(p^{-1}\) on top of (10). A new theorem must couple a genuinely independent \(p^{-1}\) gain directly to the fixed-cell/Schatten object, rather than multiplying two unrelated upper bounds after the fact.

---

## 4. Countermodel to the standalone inference from synthesized \(L^2\)

Take \(p\) ordered boundaries. On every boundary put one walk of mass \(1/p\), and give all walks the same absolute label \((Z,Q)\).

Then
\[
P=1,
\qquad
C_{\rm syn}
=
p\left(\frac1p\right)^2
=
\frac1p.
\]
So the strongest possible \(p^{-1}\) synthesized-label delocalization statement holds.

But each same-boundary pair has relative label \((0,1)\), so
\[
\Theta=\frac1p,
\qquad
M_{0,1}=\frac1p,
\qquad
\mathcal E=\frac1{p^2}.
\]

There is no further relative-label spreading at all.

This is an exact countermodel to any argument which tries to obtain the scalar terminal merely from
\[
C_{\rm syn}/P^2\ll p^{-1}.
\]

It is **not** a countermodel to the full current architecture: it deliberately does not satisfy the stronger physical fixed-cell cap \(M_{H,\nu}\ll K_t^2\). Its role is narrower and important: it proves that C07's walk \(L^2\) theorem cannot be substituted for the missing fixed-cell/Schatten saving.

---

## 5. Character gauge: an additive difference frequency is not a second saving

Whenever the additive phase has the form
\[
e_p\!\bigl(\gamma(C_r-C_q)\bigr),
\]
the associated matrix satisfies
\[
\mathsf A_{\gamma,\chi}
=
D_\gamma\mathsf A_{0,\chi}D_\gamma^\ast.
\tag{12}
\]
Hence every Schatten norm is exactly invariant:
\[
\|\mathsf A_{\gamma,\chi}\|_{S_s}
=
\|\mathsf A_{0,\chi}\|_{S_s}.
\tag{13}
\]

Therefore an average over this \(\gamma\) cannot be counted as an independent spectral gain after the same physical difference coordinate has already been used. The nonprincipal Mellin family and the additive gauge must be typed separately.

This agrees with the C03 pure-Mellin normalization audit and with the historical C08 shared-projector no-go: a shared projector may be moved between analysis and synthesis, but its group-size normalization cancels under two-sided Cauchy.

**Gate for future closure claims:** identify the exact physical equality whose Fourier inversion introduces each normalization factor. Two appearances of the same equality/projector count once.

---

## 6. Projection order and independent outer records

The current main checkpoint correctly records that the CP20 walk uses two independent outer records, say \(s\) and \(u\).

A same-left-record companion theorem of the form
\[
\#\{s:\Phi(r,s)=\lambda\}\le M^{o(1)}
\]
does not automatically control
\[
\#\{(s,u):\Phi(r,s)=\lambda\}.
\]
With \(u\) free this can be larger by a full outer-record factor.

The only legal zero-loss uses are:

1. retain \(u\) as an orthogonal/direct-sum state already present in the operator;
2. prove a genuine relation coupling \(u\) to \(s\);
3. prove an aggregate weighted theorem after the \(u\)-sum.

This is the exact fault line behind the CP95/CP100 correction. Any route that identifies the companion of one outer record with the actual second outer leaf is **FALSE unless an additional coupling lemma is supplied**.

---

## 7. Prime-scale audit: old \(p\) and native/root-scale \(q\) are not interchangeable

At the historical first-prime scale,
\[
p=n^{2+o(1)}.
\]
At the newer native/root-scale tests,
\[
q=n^{1+o(1)}.
\]

Thus
\[
p\asymp q^2.
\tag{14}
\]

One genuine \(q^{-1}\) orthogonality or one \(q\)-sized CRT modulus saves only one power of \(n\). The missing terminal factor in (11) is \(p^{-1}=n^{-2+o(1)}\).

Therefore replacing one old-\(p\) saving by one root-scale-\(q\) saving is an exponent error. To recover the same scale one needs, for example,

- two genuinely independent \(q\)-scale axes;
- a product modulus \(\gg n^2\);
- or another theorem giving an additional independent power.

Repeated use of the same native prime, the same projector, or two labels which are algebraically gauge-equivalent does not qualify.

---

## 8. Five-root decoder: the decoder survives, the bare predictor does not

The latest main five-root terminal is normalization-safe when its hypothesis is stated literally:

- five actual exposed roots are fixed;
- a bounded menu of original raw moments \((h,v)\bmod q\), or an equivalent decoded root-list supplier, is genuinely supplied;
- the selected primes divide the already-known scalar \(t\), or the cost of the external prime bank is paid;
- CRT products and singular flags are accounted for.

Under those hypotheses the rooted decoder gives a fifth-scale terminal.

The stronger shortcut
\[
\text{same five roots + same scalar + one clean native }q
\Longrightarrow
\text{subpower raw-moment menu}
\]
is **FALSE**.

The critical-height Heath--Brown--Moroz construction already in main supplies
\[
\gg n^{2/9}
\]
distinct raw moment words for the same five true roots, the same exact scalar and the same clean \(q\asymp n\), at \(M\asymp n^2\).

At this height a single root-scale modulus also has only size \(q\asymp n\), while an integer root/ordinary coordinate ranges on scale \(H\asymp n^2\). A single \(q\) therefore leaves \(\asymp n\) possible integer lifts in the worst case. This matches the exact CRT threshold in the main terminal.

**Survivor:** a genuinely independent multi-prime or multi-divisor raw-moment supplier remains a high-value route. The required product must be large in the literal coordinate being reconstructed; repeated measurements at one native prime are not new CRT factors.

---

## 9. Positive re-pairing is not a same-prime signed lower

The current private-rectangle witness with ancestor level
\[
t=15255,\qquad 113\mid t,
\]
has switched genuine levels
\[
-2163,\qquad 422,
\]
and neither is divisible by \(113\).

Therefore
\[
q\mid t
\]
on the original record does **not** propagate through positive re-pairing to
\[
q\mid t_{\rm switched}.
\]

Any closure route which transports a native character/prime mark through the positive rectangle switch without an independent divisibility theorem is **FALSE**.

The re-pairing remains useful as a positive structural supplier on the same physical roots; it simply cannot be relabelled a same-prime signed Fourier supplier.

---

## 10. Moving denominator: separate operator bounds do not multiply automatically

The actual B09/A02 scalar phase has a moving denominator. Existing square-root-scale estimates for

- the full two-factor Mellin numerator, and
- the full additive denominator

are valid local operator statements.

They do not imply the quotient/moving-denominator bound by multiplication unless the proof preserves:

1. the same physical records;
2. the original row weights;
3. the order of projection/character averaging;
4. the dependence of the denominator on the outer state.

Conditioning on the denominator first can destroy the numerator orthogonality, while averaging the numerator first can leave the denominator correlated with the selected mode. This is precisely the setting in which “two square-root bounds” may be two views of the same cancellation rather than independent gains.

**Verdict:** the quotient closure is CONDITIONAL on a joint operator theorem; separate numerator and denominator bounds are not composable by default.

---

## 11. Fibre-to-global audit rule

A bounded local fibre
\[
\#\{y:\Phi(x,y)=z\}\le M^{o(1)}
\]
is not a global scalar theorem until the remaining copies of \(x\), outer records, centers, boundaries, prime choices and row labels are summed with their actual weights.

A local fibre is globally lossless only when one of the following is proved:

- it partitions an already-existing Hilbert/direct-sum state;
- it is inserted before a genuine orthogonality identity;
- its weighted replication norm is bounded;
- or a positive collision/Schur theorem controls the aggregate copies.

This rule validates the C03 deterministic anchor direct-sum refinement and the C02 center-synthesis theorem, but rejects generic “constant fibre therefore global subpower” shortcuts.

---

## 12. Dependency ledger

| Candidate arrow | Verifier verdict |
|---|---|
| boundary-retained Young \(\rho_\beta=\mu_\beta*\widetilde\mu_\beta\) | **PROVED** |
| \(C_{\rm syn}\ll K_tP\) on the C02 synthesized carrier | **PROVED** on its stated branch |
| \(p^{-1}\) walk-label delocalization alone closes C08 | **FALSE** |
| correct global insertion \(\mathcal E\le\Theta C_{\rm syn}\) | **PROVED here** |
| that insertion reaches \(D_t^8/n^{16}\) | **FALSE**; gives \(D_t^8/n^{12}\) at the floor |
| fixed-cell cap + common-boundary mass | **PROVED input**, reaches \(D_t^8/n^{14}\) |
| remaining edge-uniform deficit | **OPEN**, exactly one \(p\asymp n^2\) factor at the strongest current level |
| additive difference frequency gives an extra Schatten saving | **FALSE**; gauge conjugation |
| shared projector may be counted independently on both ports | **FALSE** |
| same-record companion may replace CP20's independent second outer record | **FALSE without a coupling lemma** |
| one root-scale \(q\) is exponent-equivalent to old \(p\) | **FALSE** |
| five-root raw decoder under a supplied bounded menu | **PROVED** |
| one clean native prime forces that menu | **FALSE** at critical height |
| product-CRT raw supplier with genuinely independent factors | **VIABLE / CONDITIONAL on supplier** |
| positive same-root re-pairing preserves the original prime mark | **FALSE** |
| separate numerator and denominator operator gains close moving quotient | **CONDITIONAL / unproved** |
| bounded local fibre implies global target bound | **FALSE without replication control** |

---

## 13. Strongest surviving successors

The adversarial audit leaves four routes worth spending proof effort on.

### A. Edge-uniform terminal: put the missing \(p^{-1}\) on the fixed-cell/Schatten object

The desired theorem must improve (10), not merely reprove walk-label \(L^2\) delocalization. A useful target is an averaged joint \(S_4\) / fixed-cell estimate in which the independent physical selector is present **before** center/boundary synthesis and is compatible with the \(K_t^2\) cell cap.

Equivalently, prove that the same configurations which nearly saturate
\[
M_{H,\nu}\ll K_t^2
\]
cannot remain coherent across the genuine joint character/voltage family, with one new \(p^{-1+o(1)}\) gain that is not the existing Plancherel normalization.

### B. Edge-concentrated branch

Continue the genuine small-row phase/lift inverse. This branch is not touched by the Young no-go and already contains physical concentration unavailable in the uniform countermodel.

### C. Five-root multi-prime/raw supplier

Search for a truly independent multi-prime or multi-divisor source of raw moments/root lists. The acceptance gate is literal: product modulus/independent information must reach the critical \(H\asymp n^2\) scale, and prime choices must be priced at the five-root stage.

### D. Positive induced-necklace/private-rectangle count

Continue the true short-rectangle/high proper-secant/hollow-code route without transporting the original prime through switched levels and without inserting an unsupplied affine moment menu.

These survivors attack different obstructions and should not be collapsed into a single “spectral saving” slogan.

No scalar-eighth closure is claimed.
