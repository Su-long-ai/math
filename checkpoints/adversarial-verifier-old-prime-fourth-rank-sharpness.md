# Adversarial verifier — the old-prime positive-HS to fourth-moment gap is rank-sharp

**Audited signed upper:** support-relative-full-word-true-root-receiver.md at 451392373dcf271b3cace8b295ff3cb190b64e68.  
**Status:** the true-root common-frequency fourth upper survives. The missing positive fourth lower cannot be recovered from the positive Hilbert--Schmidt source alone; the universal rank inequality is exactly sharp even for a dense flat-entry matrix.

The old-prime receiver proves, on a balanced comparable true-record cell with \(N\) records per shore and pad \(b\),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}\,nN^3b^4.
}
\tag{1}
\]

Against the full unsigned fourth scale \(N^4b^4\), this is a saving \(N/n\) when \(N\gg n\).

The remaining issue is the lower.

---

## 1. What a positive Hilbert--Schmidt source gives universally

For any operator \(K\) of rank at most \(N\), let
\[
s_1,\dots,s_N
\]
be its singular values.

Then
\[
\|K\|_{HS}^2=\sum_js_j^2,
\qquad
\|K\|_{S_4}^4=\sum_js_j^4.
\]

Cauchy gives
\[
\boxed{
\|K\|_{S_4}^4
\ge
\frac{\|K\|_{HS}^4}{N}.
}
\tag{2}
\]

If the positive common-boundary source has natural dense scale
\[
\|K\|_{HS}^2\asymp N^2b^2,
\tag{3}
\]
then (2) gives only
\[
\boxed{
\|K\|_{S_4}^4
\gtrsim
N^3b^4.
}
\tag{4}
\]

Comparing (4) with the signed upper (1), the upper is still larger by a full factor \(n\).

So no contradiction follows from the universal positive trace floor.

---

## 2. Exact dense extremizer

Let
\[
F_{rs}=e_N(rs),
\qquad
0\le r,s<N,
\]
be the unnormalized discrete Fourier matrix, and put
\[
K=bF.
\]

Every entry has the same magnitude:
\[
|K_{rs}|=b.
\]
Hence
\[
\boxed{
\|K\|_{HS}^2=N^2b^2.
}
\tag{5}
\]

But
\[
FF^\ast=NI,
\]
so all \(N\) singular values of \(K\) are equal to
\[
b\sqrt N.
\]

Therefore
\[
\boxed{
\|K\|_{S_4}^4
=
N(b\sqrt N)^4
=
N^3b^4
=
\frac{\|K\|_{HS}^4}{N}.
}
\tag{6}
\]

Thus the universal lower (2) is **exactly sharp** even for a completely dense matrix with no small-entry defect.

The obstruction is not lack of positive mass. It is flat spectral rank.

---

## 3. What cannot close the old-prime receiver

The following implication is false at the level of current operator information:
\[
\text{large positive }HS^2
\quad\Longrightarrow\quad
\text{fourth lower stronger than }HS^4/N.
\]

Therefore none of the following alone can remove the factor \(n\):

- preserving the original entry weights;
- proving every entry/fibre is bounded;
- having a dense physical support;
- improving the prime-size receiver from \(O(p)\) targets to \(O(n)\) targets;
- averaging over the same complete character family.

Those facts improve the **upper** or preserve normalization. They do not prevent the singular values from being nearly flat.

---

## 4. What extra theorem would actually beat the extremizer?

To improve (2) by a factor \(n\), one needs an effective-rank bound
\[
\boxed{
r_{\rm eff}
:=
\frac{\|K\|_{HS}^4}{\|K\|_{S_4}^4}
\ll
\frac{N}{n}.
}
\tag{7}
\]

Equivalently, the positive source must force spectral concentration into \(N/n\) effective singular directions, rather than merely provide large total \(HS^2\).

Useful sufficient forms include:

### A. Coherent-mode lower

Exhibit a subspace of dimension \(O(N/n)\) carrying a fixed proportion of the positive \(HS^2\).

### B. Large singular value

Prove
\[
\|K\|_{\rm op}^2
\gtrsim
n\,\|K\|_{HS}^2/N.
\tag{8}
\]
Then one singular direction alone begins to beat the flat-rank model.

### C. Positive-to-nonprincipal compression

Transfer a fixed fraction of the positive mass into a genuinely small label/mode family whose cardinality is \(O(N/n)\), while retaining the same physical operator and sampling measure.

This is exactly why the current \(R_{\rm eff}\) / broad-label dichotomy is relevant: it seeks information about **spectral support size**, not another pointwise fibre estimate.

---

## 5. Interaction with the true-root receiver

The receiver theorem itself is not challenged.

It proves a genuine arithmetic fourth-moment upper:
prescribed relative \((H_i-H_j,Q_i/Q_j)\) has only \(O(n)\) true targets, including historical \(p\asymp n^2\).

The adversarial conclusion is only about composition:

> the receiver upper cannot be closed against a positive source by inserting the universal trace-fourth floor.

A successful proof must add a rank/coherence theorem on the **same original operator family**, or use a different positive reduction that already produces a fourth lower of the required size.

No scalar-eighth closure is claimed.
