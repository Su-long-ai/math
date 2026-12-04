# Coarsen stationary pairing to (q, j, z_A, z_B): no common p-label is needed

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** strengthens the stationary normalization audit using the new common-cell scalar terminal.  The two stationary entries do not need the same full colour, or even the same first prime \(p\).  It is enough that they share the square prime \(q\), the full A-column \(q^2\)-cell \(j\), and the two actual stationary roots \(z_A,z_B\).  This reduces the Cauchy bucket entropy to \(M^{o(1)}Qn^2\) and yields
\[
T\ll M^{o(1)}n^{9/2}P Q^2.
\]
Thus the stationary branch is excluded whenever
\[
\delta>\frac12+a+2\beta
\]
with margin.  Arbitrarily small excess remains OPEN because the original common-depth-two extraction still costs \(P Q^2\).

Use
\[
M\asymp n^2,\qquad
P=n^a,\qquad
Q=n^{1/2+\beta}.
\]

## 1. Which labels are actually needed by the new terminal

One stationary entry consists of
\[
A=(z_A,u_A;\,v_A),
\qquad
B=(z_B,u_B;\,v_B)
\]
at exact level
\[
W
=
P(z_A)+P(u_A)-P(v_A)
=
P(z_B)+P(u_B)-P(v_B).
\]

The old stationary colour was
\[
(p,q,r,i,j,b',h_A,h_B).
\]

For cross-level cancellation followed by
\`five-root-common-cell-scalar-exactification.md\`, only the following
data must agree between two entries:

1. the square prime \(q\);
2. the **full** A-column q²-cell \(j\);
3. the actual ordered stationary roots \(z_A,z_B\).

Indeed, if entries \(1,2\) have those data in common and
\[
W_1\ne W_2,
\]
then the actual stationary roots cancel:
\[
\Delta
=
[P(u_{A_1})-P(v_{A_1})]
-
[P(u_{A_2})-P(v_{A_2})]
\]
equals the analogous B-column difference and equals
\[
W_1-W_2\ne0.
\]

The derived target block
\[
R_A=(u_{A_1},v_{A_2};\,v_{A_1},u_{A_2})
\]
has **all four roots in the same q²-cell \(j\)**.

The stationary regularity is a property of that A-column q²-cell, so the
common-cell scalar exactification applies.

Nothing in this argument requires the two entries to share

- the first prime \(p\);
- the p-row \(i\);
- the coarse B-column q-row \(b'\);
- or the p-rows \(h_A,h_B\).

The last two are automatically the residues of the fixed physical
stationary roots only when \(p\) is also fixed, but they play no role in the
q² scalar terminal.

## 2. Forgetting the first-prime label is legal

The original stationary source is a labelled positive count over
\[
p\asymp P,\qquad q\asymp Q.
\]

For one retained six-distinct stationary entry, the first prime divides one
of its literal nonzero p-matched physical gaps.  At the fixed-power
p-band, a nonzero polynomial-height integer has only \(M^{o(1)}\) eligible
prime divisors.

Therefore forgetting \(p\), its row labels, and the finite role data costs
only
\[
M^{o(1)}
\]
preimage multiplicity.

So the total unlabelled stationary entry mass remains
\[
\boxed{
\mathcal H
\gg
M^{-o(1)}
\frac{T}{nP Q^2}.
}
\tag{1}
\]

## 3. Count the coarsened buckets

Define one coarsened bucket by
\[
\boxed{
(q,j,z_A,z_B).
}
\tag{2}
\]

For fixed \(q\), let
\[
m_r
=
|A_{\rm input}\cap[r]_{q^2}|.
\]

The stationary orientation chooses the distinguished z-cell \(r\) to be one
of the least populated of the three actual q² contact cells.  In particular
the full A-column cell \(j\) obeys
\[
m_j\ge m_r.
\tag{3}
\]

For one fixed z-cell \(r\):

- the number of ordered actual stationary-root pairs
  \[
  (z_A,z_B)\in[r]_{q^2}^2
  \]
  is at most \(m_r^2\);
- the number of q²-cells \(j\) with
  \[
  m_j\ge m_r
  \]
  is at most
  \[
  \frac n{m_r}.
  \]

Hence the number of buckets (2) whose z-pair lies in this cell is at most
\[
m_r^2\frac n{m_r}
=
n m_r.
\]

Sum over \(r\):
\[
\boxed{
\#\{\text{coarsened buckets at one }q\}
\le
n\sum_r m_r
\le n^2.
}
\tag{4}
\]

Summing the square-prime bank gives
\[
\boxed{
B_{\rm coarse}
\le
M^{o(1)}Q n^2.
}
\tag{5}
\]

This is much smaller than the old full-colour-plus-z-pair budget
\[
M^{o(1)}P^2Q^2n^2.
\]

## 4. Same-level diagonal remains subpower per bucket

Fix
\[
(q,j,z_A,z_B,W).
\]

The A-column binary score is fixed:
\[
P(u_A)-P(v_A)=W-P(z_A),
\]
and both roots lie in the known q²-cell \(j\).

The B-column binary score is also fixed:
\[
P(u_B)-P(v_B)=W-P(z_B).
\]

The standard exact nonzero binary-difference divisor theorem gives only
\(M^{o(1)}\) ordered physical pairs for each column; the additional q²-cell
restriction only thins them.

Thus
\[
\boxed{
N(q,j,z_A,z_B,W)
\le M^{o(1)}.
}
\tag{6}
\]

Consequently the same-exact-level diagonal inside the Cauchy square is
\[
M^{o(1)}\mathcal H.
\tag{7}
\]

In the parameter range where the off-diagonal lower below is used, this
diagonal is negligible; otherwise it may simply be retained as the
already-paid same-level sector.

## 5. Coarsened Cauchy lower

Cauchy over (5) gives
\[
\sum_{\text{coarse buckets}}N_{\rm bucket}^2
\ge
M^{-o(1)}
\frac{\mathcal H^2}{Q n^2}.
\tag{8}
\]

After subtracting the diagonal (7), the different-level paired stationary
mass is therefore
\[
\boxed{
\gg
M^{-o(1)}
\frac{\mathcal H^2}{Q n^2}
}
\tag{9}
\]
whenever the latter dominates \(\mathcal H\) by a fixed power.

Each pair in (9) yields two derived same-scalar four-root blocks, and the
A-block is one common regular q²-cell target.

## 6. Global upper for the coarsened derived pairs

The derived B-source block is still a pair of genuine nonzero q²-chords at
one common q.

Let
\[
W_q
=
\#\{(u,v)\in A^2:
u\ne v,\ q^2\mid u-v\}.
\]

The q-light cap gives
\[
W_q\ll M^{o(1)}\frac{n^2}{Q},
\]
and nonzero-gap attachment across the q-bank gives
\[
\sum_qW_q\ll M^{o(1)}n^2.
\]

Hence
\[
\boxed{
\sum_qW_q^2
\ll
M^{o(1)}
\frac{n^4}{Q}.
}
\tag{10}
\]

Once the complete derived B-source quartet is fixed, expose one target root.
No common p-label is retained now, so there are at most \(n\) choices.

Its q²-cell is thereby known.  The exact source scalar and the common
regular q²-cell recover the exact ordinary defect of the A-target, leaving
only \(M^{o(1)}\) completions.

Repeated target endpoints are already paid.

The stationary paired preimage fibre is \(M^{o(1)}\).

Therefore
\[
\boxed{
\#\{\text{coarsened stationary derived pairs}\}
\ll
M^{o(1)}
\frac{n^5}{Q}.
}
\tag{11}
\]

## 7. New stationary parameter range

Combine (9) and (11):
\[
\frac{\mathcal H^2}{Q n^2}
\ll
M^{o(1)}\frac{n^5}{Q}.
\]
The factor \(Q\) cancels:
\[
\mathcal H
\ll
M^{o(1)}n^{7/2}.
\tag{12}
\]

Insert the positive source lower (1):
\[
\boxed{
T
\ll
M^{o(1)}
n^{9/2}P Q^2.
}
\tag{13}
\]

With
\[
P=n^a,\qquad Q=n^{1/2+\beta},
\]
this is
\[
\boxed{
T
\ll
n^{\,11/2+a+2\beta+o(1)}.
}
\tag{14}
\]

Thus a hypothetical
\[
T\ge n^{5+\delta}
\]
cannot lie on this stationary branch whenever
\[
\boxed{
\delta>\frac12+a+2\beta
}
\tag{15}
\]
with fixed margin.

This improves the p-preserving rectangle-budget threshold, which remained
near \(3/4\).

## 8. The remaining small-excess gap

The common-depth-two stationary source itself requires
\[
3a+4\beta<\delta.
\]
The new terminal therefore handles a genuine large-excess region, but
(15) cannot be met for arbitrarily small \(\delta\).

Again, the obstruction is upstream normalization:

- entering the stationary branch costs \(P Q^2\);
- the common-cell target decoder is already sharp enough;
- no additional target prime is needed.

The next useful stationary improvement must reduce the original positive
extraction loss or prove a weighted upper in the same normalization.  It
should not deepen the target CRT.
