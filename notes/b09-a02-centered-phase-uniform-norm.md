# Centered hard-level phase has uniform subpower norm on the true injective cubic tail

**Branch:** research/b09-a02-all-holonomy-mellin-energy-20261204  
**Status:** PROVED. On the one-sign strict score-injective physical tail, every nonzero scalar shift has
\[
\|\psi_t\|_{L^2(\mu)}=M^{-o(1)}
\]
from below (and at most \(1\) from above). Therefore scalar centering itself cannot create a polynomial effective-support collapse in the B09/A02 centered Hilbert placement.

This removes one of the inverse branches left in the centered scalar Hilbert-before-Mellin checkpoint.

---

## 1. Original chord-score multiplicity

On the retained strict score-injective tail define
\[
r(s)
=
\#\{(x,y)\in A^2:P(x)-P(y)=s\}.
\tag{1}
\]

Because \(P\) is injective on the retained tail,
\[
\boxed{r(0)=n.}
\tag{2}
\]

The nonzero binary cubic-difference divisor theorem gives
\[
\boxed{
L:=\max_{s\ne0}r(s)=M^{o(1)}.
}
\tag{3}
\]

No modular prime is used in this statement.

The scalar autocorrelation is
\[
R_t
=
\sum_s r(s)r(s-t),
\qquad
R_0=\sum_s r(s)^2.
\tag{4}
\]

---

## 2. Uniform upper for \(R_0\)

For \(s\ne0\),
\[
r(s)^2\le L\,r(s).
\]
Also
\[
\sum_s r(s)=n^2.
\]

Therefore
\[
\begin{aligned}
R_0
&=
r(0)^2+\sum_{s\ne0}r(s)^2\\
&\le
n^2+L\sum_{s\ne0}r(s)\\
&\le
\boxed{
(L+1)n^2.
}
\end{aligned}
\tag{5}
\]

---

## 3. Every nonzero shift loses the diagonal spike

Fix
\[
t\ne0.
\]

Let
\[
(T_tr)(s)=r(s-t).
\]
Then
\[
\begin{aligned}
\|r-T_tr\|_2^2
&=
\|r\|_2^2+\|T_tr\|_2^2
-2\langle r,T_tr\rangle\\
&=
2R_0-2R_t.
\end{aligned}
\tag{6}
\]

Now inspect only the two distinct integer coordinates
\[
s=0,\qquad s=t.
\]

At \(s=0\),
\[
r(0)-r(-t)=n-r(-t),
\]
while at \(s=t\),
\[
r(t)-r(0)=r(t)-n.
\]

Since \(t,-t\ne0\),
\[
r(t),r(-t)\le L.
\]

Hence
\[
\|r-T_tr\|_2^2
\ge
(n-r(-t))^2+(n-r(t))^2
\ge
2(n-L)^2.
\tag{7}
\]

Combining (6)--(7),
\[
\boxed{
R_0-R_t
\ge
(n-L)^2.
}
\tag{8}
\]

This is an exact characteristic-zero inequality.

---

## 4. Uniform centered-phase norm

The switch probability measure is
\[
d\mu(\alpha)
=
\frac{|S(\alpha)|^4}{R_0}\,d\alpha,
\]
and
\[
m_t=\frac{R_t}{R_0}.
\]

The centered phase is
\[
\psi_t(\alpha)=e(-\alpha t)-m_t.
\]

Main proves
\[
\|\psi_t\|_{L^2(\mu)}^2
=
1-|m_t|^2.
\tag{9}
\]

Here \(r\ge0\), so
\[
0\le R_t\le R_0
\]
and \(m_t\in[0,1]\). Therefore
\[
1-m_t^2
\ge
1-m_t
=
\frac{R_0-R_t}{R_0}.
\]

Using (5) and (8),
\[
\boxed{
\|\psi_t\|_{L^2(\mu)}^2
\ge
\frac{(n-L)^2}{(L+1)n^2}.
}
\tag{10}
\]

Since
\[
L=M^{o(1)}=n^{o(1)}
\]
in the fixed polynomial-height counterexample regime, for all sufficiently large \(n\),
\[
\boxed{
\|\psi_t\|_{L^2(\mu)}^2
\ge
M^{-o(1)}
\qquad(t\ne0).
}
\tag{11}
\]

Trivially
\[
\|\psi_t\|_{L^2(\mu)}\le1.
\]

Thus all nonzero centered hard-level phases have mutually comparable norm up to subpower.

---

## 5. Consequence for B09 centered effective support

In the centered B09 Hilbert insertion, the transition vector is
\[
A_e=\psi_{t(e)}\otimes h_e.
\]

Equation (11) gives
\[
M^{-o(1)}\|h_e\|
\le
\|A_e\|
\le
\|h_e\|.
\tag{12}
\]

Therefore
\[
\boxed{
R_{\infty,\circ}
=
\frac{\sum_e\|A_e\|}{\max_e\|A_e\|}
\ge
M^{-o(1)}
\frac{\sum_e\|h_e\|}{\max_e\|h_e\|}.
}
\tag{13}
\]

So scalar centering cannot be responsible for a fixed-power loss of weighted effective support.

Any remaining small-\(R_{\infty,\circ}\) branch is a genuine concentration of the physical coefficient vectors
\[
h_e,
\]
hence ultimately of the original row/provenance measure.

This is exactly the distinction required by the task constraint: the scalar Fourier centering is paid without replacing or smoothing the original row weights.

---

## 6. Updated generic frontier

The centered all-holonomy theorem now has only two nontrivial inverse branches before the final lower transfer:

1. a rich modular rank-one B09 correspondence at the same root-injective prime;
2. concentration of the original physical coefficient/row measure.

The previously listed near-translation-invariant scalar source is not a polynomial obstruction on the strict injective cubic tail.

The remaining proof-order question is still to route the original centered scalar excess into the literal one-character contraction before positive synthesis.

**Main scalar theorem remains OPEN.**
