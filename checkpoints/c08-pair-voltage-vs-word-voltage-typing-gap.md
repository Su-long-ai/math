# C08 checkpoint — heavy-strip pair voltage and two-port word voltage are different operators

**Status: PROVED typing correction / missing intertwiner. Scalar eighth remains OPEN.**

The current synchronized-CRT route uses two statements which both write an
additive coordinate as \(H\):

1. the heavy-strip positive-to-signed lower attaches a triple
   \[
   (\tau_e,H_e,c_e)
   \]
   to each ordered **leaf pair** \(e=(R_j,R_k)\);
2. the complete two-port TT* upper uses the **word-relative** voltage
   \[
   H_{\rm word}
   =
   Z(W)-Z(W'),
   \]
   where each walk has two independently selected crossed ports.

These are not automatically the same physical coordinate.

There is a genuine identity at the **single source-target record** level:
the endpoint formula for literal graph voltage equals the midpoint-gap
formula used by the native-frame relative-voltage theorem.  But after the
C02 two-port role switch, the word voltage is a different multilinear
combination.  No current checkpoint proves an intertwiner from the direct
leaf-pair voltage to this two-port word voltage.

Therefore the assertion

\[
\boxed{
\text{heavy-strip pair Parseval lower}
\quad\Longrightarrow\quad
\text{lower for the same }(H,\nu)\text{ transform used by the two-port upper}
}
\]

is **not yet justified as written**.

This is a projection-order issue, not a local fibre issue.

---

## 1. Single record-pair identity is valid

Let a source conditional record have two chords with midpoint-gap data

\[
(m,j),\qquad(n,s),
\]

and a target record have

\[
(u,r),\qquad(v,t).
\]

Let their original row colours be \(g,h\).

The native-frame relative-voltage formula is

\[
\boxed{
H(q,d)
=
(g-h)
\left[
\frac{u-m}{j-r}
-
\frac{v-n}{s-t}
\right].
}
\tag{1}
\]

In endpoint coordinates, write the source first chord as
\((x,y)\), target first chord as \((a,b)\).  Then

\[
x=m+\frac j2,\qquad
a=u+\frac r2,
\]

so

\[
a-x=(u-m)+\frac{r-j}{2}.
\]

Hence

\[
\frac{a-x}{j-r}
=
\frac{u-m}{j-r}-\frac12.
\tag{2}
\]

The same calculation on the second chord gives

\[
\frac{c-z}{s-t}
=
\frac{v-n}{s-t}-\frac12.
\tag{3}
\]

Subtracting cancels the two constants. Therefore the literal endpoint
graph voltage

\[
H_{\rm gr}(q,d)
=
(g-h)
\left[
\frac{a-x}{j-r}
-
\frac{c-z}{s-t}
\right]
\tag{4}
\]

satisfies exactly

\[
\boxed{
H_{\rm gr}(q,d)=H(q,d).
}
\tag{5}
\]

So there is no endpoint/midpoint convention problem.

---

## 2. C02 two-port walks use different physical arguments

C02 checkpoint 23 starts from a center record

\[
r=(x_1,x_2;y_1,y_2)
\]

and fixes two center ports

\[
\pi_1=(x_1,y_1),
\qquad
\pi_2=(x_1,y_2).
\]

For **each port separately** and for each outer neighbor \(s\), it chooses
a deterministic admissible outer chord

\[
d_i(r,s)=(u_i,v_i).
\]

Thus one walk

\[
W_r(s,u)
\]

uses

- port 1 against outer record \(s\);
- port 2 against a generally different outer record \(u\).

Its genuine additive half-label has the form

\[
\boxed{
Z(W_r(s,u))
=
\epsilon_1\zeta_1(r,s)
+
\epsilon_2\zeta_2(r,u),
}
\tag{6}
\]

with the physical orientation signs.

For two centers \(r,r'\) and a common-boundary word, the TT* additive label is

\[
\boxed{
H_{\rm word}(r,r';s,u)
=
\epsilon_1[
\zeta_1(r,s)-\zeta_1(r',s)]
+
\epsilon_2[
\zeta_2(r,u)-\zeta_2(r',u)].
}
\tag{7}
\]

This is exactly the factorization used in C02's latest strict
center-pair convolution theorem.

By contrast, the direct record-pair voltage is

\[
\boxed{
H_{\rm pair}(r,r')
=
H(r,r')
=
V_1(r,r')-V_2(r,r'),
}
\tag{8}
\]

where both target chords come from the **same target record \(r'\)**.

Equations (7) and (8) have different arguments and different arity.

The C02 port map makes the distinction even sharper: the two outer chords
\(d_1(r,s)\), \(d_2(r,u)\) are selected independently from two outer records.
There is no statement in checkpoint 23 that they reassemble into the
single target-record pairing used in (8).

---

## 3. A universal center-pair reduction is impossible

Suppose, as would be needed to identify the pair lower with the word upper
without an additional bridge, that the source-pair relative voltage against
an outer target were determined only by the source pair:

\[
H(r,d)-H(r',d)=F(r,r').
\tag{9}
\]

Then for any two physical targets \(d_1,d_2\),

\[
H(r,d_1)-H(r,d_2)-H(r',d_1)+H(r',d_2)=0.
\tag{10}
\]

But C01 already gives a fully live physical counterexample.

At

\[
p=59,\qquad P(X)=X^3+X,
\]

take source records

\[
q_1=((7,29),(21,45)),
\qquad
q_2=((34,38),(9,42)),
\]

and target records

\[
d_1=((40,16),(27,26)),
\qquad
d_2=((51,13),(43,19)).
\]

All four records have the same exact nonzero level

\[
t=57820,
\]

the sources lie in the same original row \(g=4\), the targets in row
\(h=43\), and all cross cells have the same native score shift
\(\tau=34\).

The genuine physical voltage matrix is

\[
\boxed{
\bigl(H(q_i,d_j)\bigr)
=
\begin{pmatrix}
12&24\\
42&34
\end{pmatrix}
\pmod{59}.
}
\tag{11}
\]

Its rectangle curl is

\[
12-24-42+34
=
39
\not\equiv0\pmod{59}.
\tag{12}
\]

Thus

\[
H(q_1,d)-H(q_2,d)
\]

really depends on the target \(d\), even after fixing exact level,
source/target rows and native score shift.

So the word-level relative voltage cannot be replaced by a
center-pair-only colour.

---

## 4. Consequence for the heavy-strip lower

The heavy-strip signed-lower checkpoints currently write, for each ordered
leaf pair \(e=(j,k)\),

\[
x(e)=(\tau_e,H_e,c_e)
\]

and then state that the same \((\gamma,\chi,\xi_H)\) transform feeds the
relative-frame / two-port TT* upper.

For this to be valid one needs one of the following explicit statements.

### Option A: \(H_e\) is the direct leaf-pair voltage

If

\[
H_e=H_{\rm pair}(R_j,R_k),
\]

then Sections 2--3 prove that it is **not** the same variable as
\(H_{\rm word}\).  A new intertwining theorem is required.

### Option B: \(H_e\) is already a word-level relative voltage

Then the heavy-strip lower must specify the required outer target(s) or
two-port walk before defining \(H_e\).  An ordered leaf pair by itself does
not determine (7).  The current heavy-strip notes do not provide this
additional state.

In particular, the later deterministic all-triple bridge

\[
(r,s,u)\mapsto W_r(s,u)
\]

does not retroactively turn a two-leaf pair atom into a unique word atom:
for one center pair there remain two independent outer leaves.

Therefore the exact Parseval identity for pair atoms is valid for any
deterministic pair label, but its comparison with the word-level TT* upper
requires a **new transport of the voltage coordinate**.

---

## 5. What remains valid

This correction does not undo the substantial recent progress.

The following remain valid independently:

1. zero-curl excess forces polynomial root-private synchronized CRT strips;
2. the deterministic all-triple C02 map gives \(\Theta(K^3)\) walks and
   \(\Omega(K^4)\) clean common-boundary words;
3. C02's latest fixed-center-pair convolution gives a genuine
   \(K^{-1+o(1)}\) collision saving for the **word-level**
   \((H_{\rm word},\nu_{\rm word})\);
4. fixed native shift \(\tau\) makes center pairs a directed matching;
5. the single source-target voltage formula is physically correct and
   non-gauge.

What must be corrected is only the claimed direct feed

\[
\text{pair-atom signed lower}
\to
\text{word-level TT* upper}.
\]

The safe successors are:

- derive the signed lower directly on the \(\Omega(K^4)\) word reservoir;
- or prove a weighted intertwiner from the pair-atom voltage state to the
  word-relative voltage state;
- or use the new \(K^{-1}\) word-level strictness inside a positive
  extraction that never invokes pair-level \(H_e\).

---

## 6. Verifier ledger

- endpoint graph voltage = midpoint native-frame voltage on one record pair:
  **PROVED**;
- direct leaf-pair voltage = two-port word-relative voltage:
  **FALSE as a universal identity**;
- source-pair relative voltage independent of outer target:
  **FALSE**, physical \(p=59\) rectangle-curl witness;
- heavy-strip pair Parseval and word TT* use the same \(H\) without a new
  state/bridge: **UNPROVED / typing gap**;
- complete two-port word reservoir and center-pair \(K^{-1}\) strictness:
  **remain valid**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
