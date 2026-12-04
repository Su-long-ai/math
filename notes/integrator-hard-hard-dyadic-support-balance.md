# Hard-hard transition rectangle: dyadic two-margin support balance

**Status: PROVED deterministic sharpening of the private-\(C_4\) residual.**
No new cubic estimate is used.  The result combines the exact re-paired
transition rectangle kernel with its two marginal identities and the
subpower-proper companion-switch colouring.

It strengthens the coarse statement
\[
H:=|\{t:R_t\ge U\}|>\sqrt{nU}
\]
for every unclosed short branch: after dyadizing the companion switch
separately, an unclosed bin must be wide in **three simultaneous senses**.

The unrestricted scalar eighth remains OPEN.

---

## 1. Rectangle kernel

Use
\[
r(q)=\#\{(x,y)\in A^2:P(x)-P(y)=q\}
\]
and
\[
R_D=\sum_q r(q)r(q+D).
\]

For one fixed original transition increment \(D\), define
\[
w_D(q)=r(q)r(q+D),
\]
and the re-paired rectangular correlation
\[
\boxed{
\mathcal R(D,t)
=
\sum_q w_D(q)w_D(q+t)
=
\sum_q
r(q)r(q+D)r(q+t)r(q+D+t).
}
\tag{1}
\]

Every hollow private \(C_4\) with original switch \(D=t_0\) and one
companion switch \(t=t_1\) maps to one term of (1) with only
\(M^{o(1)}\) physical multiplicity.

Thus, for any sets of scalar levels \(\mathcal D,\mathcal T\),
\[
\boxed{
N_{C_4}(\mathcal D,\mathcal T)
\le
M^{o(1)}
\sum_{D\in\mathcal D}
\sum_{t\in\mathcal T}
\mathcal R(D,t).
}
\tag{2}
\]

All further hollow/private/root-injective constraints only thin this count.

---

## 2. Both exact marginals

The row identity is
\[
\begin{aligned}
\sum_t\mathcal R(D,t)
&=
\sum_qw_D(q)\sum_tw_D(q+t)\\
&=
\left(\sum_qw_D(q)\right)^2\\
&=
\boxed{R_D^2}.
\end{aligned}
\tag{3}
\]

By symmetry in \(D\) and \(t\),
\[
\boxed{
\sum_D\mathcal R(D,t)=R_t^2.
}
\tag{4}
\]

Indeed
\[
\sum_D
r(q+D)r(q+D+t)
=
R_t
\]
for each \(q\), and summing \(r(q)r(q+t)\) gives another \(R_t\).

These are exact identities, not inequalities.

---

## 3. Pointwise proper-colour bound

For nonzero live cubic chord scores,
\[
r(q)\le L=M^{o(1)}.
\]
Hence
\[
w_D(q)\le M^{o(1)}.
\]

Therefore
\[
\mathcal R(D,t)
\le
\|w_D\|_\infty\|w_D\|_1
\le
M^{o(1)}R_D.
\tag{5}
\]

Symmetrically,
\[
\mathcal R(D,t)\le M^{o(1)}R_t.
\tag{6}
\]

Thus
\[
\boxed{
\mathcal R(D,t)
\le
M^{o(1)}\min(R_D,R_t).
}
\tag{7}
\]

On a companion bin with \(R_D\asymp U\) and \(R_t\asymp W\ge U\),
\[
\boxed{
\mathcal R(D,t)\le M^{o(1)}U.
}
\tag{8}
\]

This is the transition-kernel form of the switched-level proper-colour
theorem.

---

## 4. Separate the original and companion hard supports

Define
\[
\mathcal D_U
=
\{D:U\le R_D<2U\},
\qquad
H_U=|\mathcal D_U|,
\tag{9}
\]
and for dyadic \(W\ge U\),
\[
\mathcal T_W
=
\{t:W\le R_t<2W\},
\qquad
H_W=|\mathcal T_W|.
\tag{10}
\]

Let
\[
\mathcal I_{U,W}
\]
be the hollow private-\(C_4\) population whose original switch lies in
\(\mathcal D_U\) and chosen companion switch lies in \(\mathcal T_W\).

By (2), (3), (4), and (8),
\[
\boxed{
\mathcal I_{U,W}
\le
M^{o(1)}
\min
\left(
H_UU^2,\;
H_WW^2,\;
H_UH_WU
\right).
}
\tag{11}
\]

The three terms have distinct meanings:

1. sum the full \(t\)-marginal for each original \(D\);
2. sum the full \(D\)-marginal for each companion \(t\);
3. use the proper-colour pointwise bound on every dyadic cell.

No support model is inserted.

---

## 5. Exact target-scale consequence

The private-\(C_4\) target at original dyad \(U\) is
\[
M^{o(1)}nU^2.
\tag{12}
\]

Therefore one companion bin \((U,W)\) is already paid if **any one** of
\[
\boxed{
H_U\le n,
}
\tag{13}
\]
\[
\boxed{
H_W\le n\left(\frac UW\right)^2,
}
\tag{14}
\]
or
\[
\boxed{
H_UH_W\le nU
}
\tag{15}
\]
holds.

Since there are only \(O(\log n)\) dyadic \(W\)'s, all paid bins may be
summed into the target with a subpower loss.

Hence every genuinely unclosed hard-hard rectangle bin must satisfy
simultaneously
\[
\boxed{
H_U>n,
}
\tag{16}
\]
\[
\boxed{
H_W>n\left(\frac UW\right)^2,
}
\tag{17}
\]
and
\[
\boxed{
H_UH_W>nU.
}
\tag{18}
\]

This is strictly stronger than merely requiring the total hard support
\[
|\{t:R_t\ge U\}|>\sqrt{nU}.
\]

For example, a superwide hard tail with only \(O(n)\) original
\(U\)-dyad levels is already completely paid by the row marginal (3).

---

## 6. Same-dyad specialization

When the companion switch also has
\[
W\asymp U,
\]
write
\[
H=H_U.
\]

Then (11) gives
\[
\mathcal I_{U,U}
\le
M^{o(1)}
\min(HU^2,H^2U).
\tag{19}
\]

Thus the same-dyad branch is paid whenever
\[
H\le n
\tag{20}
\]
or
\[
H\le\sqrt{nU}.
\tag{21}
\]

Since \(U\ge n\) on every nontrivial hard dyad, (21) is the stronger
condition.  The genuine same-dyad residual is
\[
\boxed{
H>\sqrt{nU}.
}
\tag{22}
\]

So the earlier superwide condition is exactly the balanced specialization
of the more general three-way support balance (16)--(18).

---

## 7. Off-diagonal companion scales are more rigid

If
\[
W\gg U,
\]
then (17) becomes
\[
H_W
>
n\left(\frac UW\right)^2,
\tag{23}
\]
while (18) still requires
\[
H_W>\frac{nU}{H_U}.
\tag{24}
\]

Thus a very high companion scale cannot remain merely as a sparse tail:
to survive, it must carry enough levels to defeat both its own exact
column marginal
\[
\sum_D\mathcal R(D,t)=R_t^2
\]
and the original-dyad proper-colour count.

This is useful because a future labeled theorem no longer has to treat
all \(W\ge U\) uniformly.  It may assume the quantitative lower support
conditions (16)--(18) from the start.

---

## 8. Global mass side conditions

The trivial first moment identity
\[
\sum_tR_t=n^4
\tag{25}
\]
implies
\[
H_UU\le n^4,
\qquad
H_WW\le n^4.
\tag{26}
\]

Combining (16)--(18) with (26) gives an explicit feasible box for every
remaining dyadic pair.  For instance,
\[
H_U>n,\qquad H_U\le \frac{n^4}{U},
\tag{27}
\]
and
\[
\max\!\left(
n(U/W)^2,\,
nU/H_U
\right)
<
H_W
\le
\frac{n^4}{W}.
\tag{28}
\]

These inequalities do not close the branch by themselves, but they remove
all sparse-support off-diagonal configurations before any cubic label is
used.

---

## 9. Relation to the long-necklace carrier

The A2 parallel-ladder TT* carrier produces the same fixed-increment
transition rectangle geometry after pairing two full-label chains.

Therefore the marginal identities (3)--(4) and support-balance reduction
apply to its **score projection** as well.

They do not replace the long carrier's holes or B09 phases.  Their role is
to isolate the only score-level population on which a common labeled
hard-hard rectangle theorem still has to act.

---

## 10. Updated target

A future short/long common theorem may now assume, on one dyadic
\((U,W)\) cell:

- \(R_D\asymp U\) on \(H_U>n\) original levels;
- \(R_t\asymp W\ge U\) on
  \(H_W>n(U/W)^2\) companion levels;
- \(H_UH_W>nU\);
- bank-first global root/score injectivity at the native prime of the
  original level;
- the real cubic decorations already present on the transition rectangle.

No unlabeled estimate can improve (11) in general.  The missing gain must
come from one of the physical labels (B09, Cayley/Ceva, raw moment face,
connector chord, or induced-hole data).

**Main scalar theorem remains OPEN.**
