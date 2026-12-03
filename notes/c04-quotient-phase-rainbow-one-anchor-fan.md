# C04 checkpoint 40 — hard endpoint mass forces a root-private quotient-phase-rainbow one-anchor fan

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED physical localization of the phase-rich branch. Scalar eighth remains OPEN.

C08 checkpoint 23 isolates the low-centered-Mellin alternative as broad support
in the genuine B09 quotient phase
\[
\theta=\lambda/\mu.
\]
That statement is global.  This checkpoint strengthens the physical form
needed by the codegree route:

> on the jointly selected hard exact level, there is one **fixed full source
> record** with a target fan of reciprocal-row mass
> \[
> n^{\delta-o(1)}
> \]
> whose target records are pairwise root-disjoint and whose actual B09
> quotient phases are pairwise distinct.

In fact a polynomial weighted family of source records has an
\(n^{1+\delta-o(1)}\) target load before the final rainbow thinning.

No nonprincipal character lower bound is assumed.

---

## 1. Hard-level notation

Fix the jointly selected good first prime and exact nonzero level \(t\).

For every retained full four-root record \(R\), write
\[
m_R=\frac1{N_{g(R)}}.
\]

Let
\[
A_t=\sum_R m_R.
\]

Let \(\mathcal E_t\) be the retained ordered endpoint-disjoint,
different-row covariance atoms.  Their positive reciprocal-row mass is
\[
D_t
=
\sum_{(R,S)\in\mathcal E_t}
m_Rm_S.
\tag{1}
\]

The hard-level localization gives
\[
\boxed{
D_t\ge n^{1+\delta-o(1)}A_t.
}
\tag{2}
\]

All finite pairing/orientation choices below cost only an absolute factor.
Choose one deterministic B09 transition role on each atom and, if necessary,
retain one role-class carrying a fixed positive fraction of (1).  Rename its
mass \(D\); then
\[
D\ge n^{-o(1)}D_t
\]
and (2) remains valid at the exponent level.

For a fixed source record \(R\), define its target load
\[
d(R)
=
\sum_{\substack{S:(R,S)\in\mathcal E_t\\
\text{in the retained role}}}
m_S.
\tag{3}
\]
Then
\[
\boxed{
D=\sum_R m_Rd(R).
}
\tag{4}
\]

---

## 2. A polynomial weighted set of source records has huge target load

Let
\[
A_{\rm src}
=
\sum_{R:\,d(R)>0}m_R
\le A_t.
\]

Set
\[
L=\frac{D}{2A_{\rm src}}.
\tag{5}
\]

Let
\[
\mathcal H
=
\{R:d(R)\ge L\}.
\]

The complement contributes at most
\[
\sum_{R\notin\mathcal H}m_Rd(R)
<
L A_{\rm src}
=
D/2.
\]
Hence
\[
\sum_{R\in\mathcal H}m_Rd(R)\ge D/2.
\tag{6}
\]

Since \(d(R)\le A_t\),
\[
\sum_{R\in\mathcal H}m_R
\ge
\frac{D}{2A_t}
\ge
n^{1+\delta-o(1)}.
\tag{7}
\]

Moreover every \(R\in\mathcal H\) satisfies
\[
d(R)
\ge
\frac{D}{2A_{\rm src}}
\ge
\frac{D}{2A_t}
\ge
\boxed{n^{1+\delta-o(1)}}.
\tag{8}
\]

Thus the hard covariance does not merely produce one exceptional heavy
source: a source family of reciprocal-row mass \(n^{1+\delta-o(1)}\) has
the same superlinear target load.

---

## 3. One quotient phase has at most \(n^{1+o(1)}\) target load at a fixed source

Fix one \(R\in\mathcal H\).

The chosen transition role fixes a visible source chord
\[
c=c(R).
\]

For one target record \(S\), write the visible crossed target chord as
\[
d=(z,w),
\qquad z,w\in A.
\]

Fix one nonzero quotient-phase value
\[
\vartheta\in\mathbf F_p^\times.
\]

For every fixed physical graph boundary root \(z\), main's
fixed-boundary quotient-phase theorem proves
\[
\#\{w:
\theta(c;z,w)=\vartheta\}
\le2
\tag{9}
\]
on the live positive-tail chart.

For one fixed target chord \((z,w)\) and the original exact level \(t\), the
binary cubic exact-score/divisor theorem gives only
\[
M^{o(1)}
\]
full target-record provenances in the chosen role.

There are only \(n\) physical choices of \(z\).  Therefore
\[
\boxed{
\#\{S:(R,S)\in\mathcal E_t,\ 
\theta(R,S)=\vartheta\}
\le n^{1+o(1)}.
}
\tag{10}
\]

Because every reciprocal-row weight satisfies \(m_S\le1\),
\[
\boxed{
\sum_{\substack{S:(R,S)\in\mathcal E_t\\
\theta(R,S)=\vartheta}}
m_S
\le n^{1+o(1)}.
}
\tag{11}
\]

Consequently (8) implies the **local** phase-support lower bound
\[
\boxed{
\#\{\theta(R,S):
(R,S)\in\mathcal E_t\}
\ge n^{\delta-o(1)}
}
\tag{12}
\]
for every \(R\in\mathcal H\).

This is stronger geometrically than a global support count: the polynomial
phase diversity occurs through one fixed full source record.

---

## 4. Target-root conflicts also have \(n^{1+o(1)}\) degree

Still fix \(R\in\mathcal H\).

Build a conflict graph on its admissible target records \(S\).

Join distinct \(S,S'\) if either

1. their quotient phases are equal; or
2. their four physical root sets intersect.

The first conflict degree is \(n^{1+o(1)}\) by (10).

For the second, fix one physical root \(x\in A\).
A target record on the fixed exact nonzero level \(t\) containing \(x\) is
obtained, after one of finitely many chord-role choices, by:

1. choosing the companion root of the chord containing \(x\): at most \(n\)
   choices;
2. completing that fixed chord to an exact-\(t\) four-root record:
   \(M^{o(1)}\) choices by the same binary cubic divisor theorem.

Hence
\[
\#\{S:x\in V(S)\}\le n^{1+o(1)}.
\tag{13}
\]

Each target record has four roots, so the full root-conflict degree is also
\[
n^{1+o(1)}.
\tag{14}
\]

Thus the combined conflict graph has
\[
\boxed{
\Delta_{\rm conf}\le n^{1+o(1)}.
}
\tag{15}
\]

---

## 5. A root-private phase-rainbow fan retains \(n^{\delta-o(1)}\) mass

Properly color the conflict graph using
\[
n^{1+o(1)}
\]
colors.

Its vertex weights are the exact reciprocal-row masses \(m_S\), whose total
is \(d(R)\).

One color class \(\mathcal F_R\) therefore satisfies
\[
\sum_{S\in\mathcal F_R}m_S
\ge
\frac{d(R)}{n^{1+o(1)}}.
\]
Using (8),
\[
\boxed{
\sum_{S\in\mathcal F_R}m_S
\ge
n^{\delta-o(1)}.
}
\tag{16}
\]

Since \(m_S\le1\),
\[
\boxed{
|\mathcal F_R|\ge n^{\delta-o(1)}.
}
\tag{17}
\]

By construction:

- every \(S\in\mathcal F_R\) is endpoint-disjoint from the same fixed full
  source record \(R\);
- the target records in \(\mathcal F_R\) are pairwise root-disjoint;
- the actual physical B09 quotient phases
  \[
  \theta(R,S)
  \]
  are pairwise distinct;
- the original exact level \(t\), first prime, role, and reciprocal-row
  weights are unchanged.

Thus
\[
\boxed{
R\longrightarrow\mathcal F_R
}
\tag{18}
\]
is a genuine one-anchor quotient-phase-rainbow physical fan.

---

## 6. Relation to the centered-Mellin dichotomy

C08 checkpoint 23 proves that small centered Mellin energy forces global
phase richness.

Checkpoint 40 shows that the hard positive endpoint mass already forces a
stronger **local carrier statement**:
\[
\boxed{
\text{superlinear target load at one full source}
\Longrightarrow
\text{root-private quotient-phase-rainbow fan}.
}
\tag{19}
\]

This does **not** contradict the possibility of small centered Mellin
energy.  Distinct phases can make the nonprincipal Mellin energy small.
The value of (19) is structural: it localizes the low-centered alternative
to one actual source record and removes target-root collisions.

The principal character remains the positive baseline and is not an
already-paid zero mode.

---

## 7. Port-compatibility audit and corrected successor

The fan above was extracted after fixing **one deterministic B09 transition
role**.  It must not be silently identified with the two-port walk from C02
checkpoint 23.

C02's two-port bridge uses two distinct center ports
\[
\pi_1=(x,y_1),\qquad \pi_2=(x,y_2)
\]
and assigns different Cartesian neighbors to different ports.  Although
every neighbor has a valid crossed transition at each port, changing the
port changes the physical B09 quotient phase.

Therefore the conclusion
\[
\theta_{\pi_1}(R,S)\ne\theta_{\pi_1}(R,U)
\]
on the one-role fan does **not** imply
\[
\theta_{\pi_1}(R,S)\ne\theta_{\pi_2}(R,U),
\]
nor does it imply that two members of the fan already form the exact
phase-rainbow two-port object used by the signed \(XDY\) factorization.

So the safe output of this checkpoint is exactly the one-anchor fan
(18), and nothing stronger.

There are now two legitimate successors.

### Successor A — one-port use

Insert the fan directly into the physical one-port Mellin analysis map.
Because its quotient phases are pairwise distinct,
\[
\frac1{p-1}\sum_\chi
\left|
\sum_{S\in\mathcal F_R}
a_S\chi(\theta(R,S))
\right|^2
=
\sum_{S\in\mathcal F_R}|a_S|^2
\tag{20}
\]
for arbitrary coefficients \(a_S\).

This is a genuine physical Plancherel identity, not a new projector.
The remaining issue is whether the scalar lower supplies enough
\(\ell^2\)-mass on this thinned fan.

### Successor B — two-port-compatible rainbow

Run the extraction with the **ordered pair of port phases**
\[
\bigl(\theta_{\pi_1}(R,S),\theta_{\pi_2}(R,S)\bigr)
\]
retained from the start, and prove a bounded conflict degree for equality of
the cross-port quotient
\[
\theta_{\pi_1}(R,S)\,
\theta_{\pi_2}(R,U)^{-1}.
\]

Only after such a theorem may the phase-rainbow fan be fed into the exact
two-port \(XDY\) walk.

This correction preserves every proved statement in Sections 1--6 and
prevents a false one-role-to-two-port transfer.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
