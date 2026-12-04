# B09 principal deficit versus Haar baseline: exact normalization gate

**Status: PROVED correction/normalization gate for the latest principal-graph inverse. Main scalar eighth remains OPEN.**

Main now proves on every excess-carrying top word, outside the exact rank-one correspondence branch,

\[
\frac{m_{\rm prin}}{K^2}
\ll
n^{-\delta/4+o(1)}
\tag{1}
\]

when the contradiction branch has fixed-power excess \(n^\delta\).

This is a genuine combinatorial saving.  It is **not by itself** a
nonprincipal-character lower.

The relevant comparison is not with density \(1\), but with the Haar
principal density

\[
\boxed{\frac1{p-1}}.
\tag{2}
\]

At the live root-scale prime \(p\asymp n\), the bound in (1) is generally
much larger than \(1/(p-1)\) for small fixed \(\delta\).  Thus a holonomy
histogram may satisfy (1) and still be exactly Haar-uniform, in which case
every nonprincipal B09 character coefficient vanishes.

The exact extremal formula below gives the sharp gate.

---

## 1. Weighted literal-holonomy histogram

Let \(c_\eta\ge0\) be the original physical pair weight at literal B09
holonomy

\[
\eta\in\mathbf F_p^\times.
\]

Put

\[
W=\sum_\eta c_\eta,
\qquad
P=c_1.
\tag{3}
\]

For every multiplicative character \(\chi\), define

\[
F(\chi)=\sum_\eta c_\eta\chi(\eta).
\tag{4}
\]

Then \(F(1)=W\).

Character Parseval gives

\[
\frac1{p-1}\sum_\chi|F(\chi)|^2
=
\sum_\eta c_\eta^2.
\tag{5}
\]

Therefore

\[
\boxed{
\mathcal E_{\rm np}
:=
\frac1{p-1}\sum_{\chi\ne1}|F(\chi)|^2
=
\sum_\eta c_\eta^2-\frac{W^2}{p-1}.
}
\tag{6}
\]

---

## 2. Sharp lower at fixed total mass and fixed principal mass

At fixed \(W\) and \(P=c_1\), the remaining \(p-2\) bins have total
\(W-P\).  Cauchy gives

\[
\sum_{\eta\ne1}c_\eta^2
\ge
\frac{(W-P)^2}{p-2}.
\]

Substitution into (6) gives

\[
\boxed{
\mathcal E_{\rm np}
\ge
\frac{\big((p-1)P-W\big)^2}
{(p-1)(p-2)}.
}
\tag{7}
\]

Equality holds exactly when all \(\eta\ne1\) bins have equal mass.

Hence the only scalar discrepancy visible from \(P\) is

\[
\boxed{
\Delta_{\rm Haar}:=(p-1)P-W.
}
\tag{8}
\]

In particular, if

\[
P=\frac{W}{p-1},
\tag{9}
\]

and all holonomy bins are uniform, then

\[
\boxed{\mathcal E_{\rm np}=0.}
\tag{10}
\]

So “principal pairs are a power-small fraction of all pairs” is not the
right normalization criterion.

---

## 3. Audit of the new top-word principal deficit

On a transition-distinct top word, write \(N\asymp K\) up to the integrated
subpower thinning.  The total ordered root-disjoint pair population is

\[
W\asymp K^2.
\tag{11}
\]

Main gives

\[
P=m_{\rm prin}
\ll
K^2n^{-\delta/4+o(1)}.
\tag{12}
\]

At the live root-scale prime

\[
p\asymp n,
\tag{13}
\]

the Haar baseline is

\[
\frac{W}{p-1}
\asymp
\frac{K^2}{n}.
\tag{14}
\]

For any fixed \(0<\delta<4\),

\[
n^{-\delta/4}
\gg
n^{-1}.
\tag{15}
\]

Thus (12) does not imply either

\[
P<\frac{W}{p-1}
\]

or any fixed relative separation from \(W/(p-1)\).

The perfectly uniform histogram

\[
c_\eta=W/(p-1)
\]

satisfies (12) for every fixed small \(\delta>0\) once \(n\) is large, but
has zero nonprincipal energy.

Therefore

\[
\boxed{
\text{the latest fixed-power principal deficit is not yet a literal
nonprincipal B09 lower.}
}
\tag{16}
\]

This does not weaken the KST theorem. It identifies the exact remaining
normalization step advertised in main.

---

## 4. What would be sufficient

Any one of the following is enough.

### A. Haar-scale principal separation

Prove

\[
\left|
P-\frac{W}{p-1}
\right|
\ge
\rho\,\frac{W}{p-1}
\tag{17}
\]

for fixed-power \(\rho\). Then (7) gives

\[
\boxed{
\mathcal E_{\rm np}
\gg
\rho^2\frac{W^2}{p^2}.
}
\tag{18}
\]

### B. Joint nonuniformity with a second physical coordinate

Retain an already-legitimate coordinate \(y\) and use the joint histogram

\[
c_{y,\eta}.
\]

If each \(y\)-slice is nearly Haar-uniform in \(\eta\), the literal B09
character alone is exhausted; a mixed centered transform in \(y\) and
\(\eta\) is required.

The natural current \(y\)'s are:

- the centered hard-level phase
  \[
  \psi_t(\alpha)=e(-\alpha t)-m_t;
  \]
- exact parallel displacement \(\Delta\);
- the full raw-state increment word;
- the eight ordinary-gap divisor coordinates.

### C. Exact inverse carrier

If the principal graph exceeds the KST line, main already forces the exact
rank-one correspondence

\[
d(b)-d(a)=D,\qquad
U(a)V(b)=c,\qquad
\varphi(a,b)=A(a)B(b).
\tag{19}
\]

That branch should be paid arithmetically rather than Fourier-averaged.

---

## 5. Correct generic frontier

Outside the rank-one correspondence branch, main proves power sparsity of
the principal graph.  The remaining generic analytic obstruction is more
precisely:

\[
\boxed{
\text{literal B09 holonomy may still be nearly Haar-uniform}.
}
\tag{20}
\]

Near-Haar uniformity is exactly the case in which principal counting gives
no nonprincipal mode.

Therefore the lawful next analytic step is a **centered joint transform**:
combine literal B09 holonomy with one already-physical centered scalar /
switch coordinate before positivity.

No additional principal codegree theorem can cross the gate (20) by itself.
