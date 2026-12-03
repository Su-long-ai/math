# C08 checkpoint 19 — equal-\((H,\nu)\) collisions have subpower eighth-edge closing fibre

**Status: PROVED local collision-closing theorem. Scalar eighth remains OPEN.**

Checkpoint 18 replaces the unsafe sequence

\[
\text{positive fixed-voltage selection}\to\text{recover the B09 character}
\]

by the genuine joint collision energy

\[
\mathcal E_{H,\nu}
=
\sum_{H,\nu}M_{H,\nu}^2,
\]

where one physical four-edge two-port word \(C\) carries its actual
multi-level voltage \(H(C)\) and one-character holonomy \(\nu(C)\).

A pair counted by \(\mathcal E_{H,\nu}\) consists of two physical two-port
words \(C,C'\) satisfying

\[
H(C)=H(C'),
\qquad
\nu(C)=\nu(C').
\tag{1}
\]

It is important not to misread (1) as saying that either individual word has
zero voltage or unit character holonomy.

This checkpoint proves the coordinate-correct replacement:

> fix any seven decorated crossed transitions in a pair of genuine
> common-boundary two-port words.  Requiring equality of the two physical
> voltages and equality of the two physical one-character holonomies leaves
> only \(M^{o(1)}\) possibilities for the eighth decorated transition.

Thus the new joint collision energy has the same local closing rigidity as
C02's zero-voltage/unit-holonomy four-edge trace, without changing the
physical selector.

---

## 1. Two words and the missing edge

Work in one fixed genuine \((p,t_0)\) endpoint-disjoint cell on the cleaned
B09/B04 chart.

Let

\[
C=(e_1,e_2,e_3,e_4)
\]

and

\[
C'=(f_1,f_2,f_3,f_4)
\]

be two physical common-boundary two-port words.  Each decorated transition
retains its full original center/neighbor/port provenance.

Use the same orientation signs

\[
\epsilon_i\in\{\pm1\}
\]

as in C02's two-port joint-holonomy theorem.  Write the genuine per-edge
carrier coordinates as

\[
\zeta(e)\in\mathbf F_p,
\qquad
\nu(e)\in\mathbf F_p^\times.
\]

Then

\[
H(C)=\sum_{i=1}^4\epsilon_i\zeta(e_i),
\tag{2}
\]

and

\[
\nu(C)=\prod_{i=1}^4\nu(e_i)^{\epsilon_i}.
\tag{3}
\]

The corresponding formulas hold for \(C'\).

Fix seven decorated edges, say

\[
e_1,e_2,e_3,e_4,
\qquad
f_1,f_2,f_3,
\]

and ask for possible \(f_4\) such that (1) holds.

The entire first word \(C\) is now fixed, hence so are the target values

\[
H_0:=H(C),
\qquad
\nu_0:=\nu(C).
\tag{4}
\]

---

## 2. The original exact level makes the missing source port subpower

The fourth edge \(f_4\) belongs to one genuine second two-port word \(C'\).

Exactly as in C02 checkpoint
\`c02-two-port-joint-holonomy-closing-fibre.md\`, fixing the first three
decorated edges of that word fixes

- its two graph-boundary roots;
- the second graph-center root;
- one companion root in the second center record;
- the original exact scalar level \(t_0\).

If the missing source port is

\[
\bar c_1=(y,\bar y_1),
\]

the unused pair in the corresponding center record obeys one exact binary
cubic-difference equation

\[
P(\bar x_2)-P(\bar y_1)
=
t_0-P(y)+P(\bar y_2)
=:L_{\bar r}.
\tag{5}
\]

The zero right-hand side is excluded by the live four-distinct chart (or is
already on a paid degeneracy lane).  Therefore the binary
cubic-difference divisor theorem gives

\[
\boxed{
\#\{(\bar x_2,\bar y_1)\text{ compatible with the fixed prefix}\}
\le M^{o(1)}.
}
\tag{6}
\]

So the missing fourth source chord belongs to an \(M^{o(1)}\)-sized menu
before any spectral label is used.

---

## 3. Equal word invariants determine the eighth edge labels

The equality

\[
H(C')=H_0
\]

forces

\[
\boxed{
\zeta(f_4)
=
\epsilon_4
\left(
H_0-\sum_{i=1}^3\epsilon_i\zeta(f_i)
\right),
}
\tag{7}
\]

with the harmless convention change if the chosen orientation uses
\(\epsilon_4^{-1}=\epsilon_4\).

Likewise

\[
\nu(C')=\nu_0
\]

forces

\[
\boxed{
\nu(f_4)
=
\left(
\nu_0
\prod_{i=1}^3\nu(f_i)^{-\epsilon_i}
\right)^{\epsilon_4}.
}
\tag{8}
\]

Thus for every source-port candidate from (6), the eighth transition must
lie in one prescribed genuine carrier cell

\[
(\zeta,\nu)=(\zeta_4,\nu_4).
\tag{9}
\]

If (7) or (8) lands in a removed zero-phase / denominator lane, there is no
generic completion; that only decreases the live fibre.

---

## 4. The all-row joint fibre closes the target chord

C08 checkpoints 15--16 prove the full generic source-pair version of the
genuine level-weighted voltage + physical one-character joint fibre.

The C01/C02 all-row specialization used in the original four-edge closing
proof gives, for one fixed physical source chord and one prescribed live
\((\zeta,\nu)\) pair, only \(M^{o(1)}\) physical target chords across all
target rows and crossed levels.

Applying this to every source candidate in (6) gives

\[
\boxed{
\#\{\text{physical target chords for }f_4\}
\le M^{o(1)}.
}
\tag{10}
\]

Finally, fixed-\(t_0\) two-port provenance gives only \(M^{o(1)}\) original
neighbor-record/port decorations above one selected crossed target chord.

Multiplying the three subpower factors proves

\[
\boxed{
\#\{f_4:
C' \text{ is physical and }
(H(C'),\nu(C'))=(H(C),\nu(C))\}
\le M^{o(1)}
}
\tag{11}
\]

for every fixed ordered seven-edge prefix.

By cyclic symmetry the same statement holds with any of the eight decorated
edge positions designated as the missing edge.

---

## 5. Weighted corollary for factorized edge weights

Let decorated transitions have nonnegative weights

\[
0\le w(e)\le\beta,
\qquad
\sum_e w(e)=\mu.
\tag{12}
\]

For two four-edge words use the factorized pair weight

\[
W(C,C')
=
\prod_{e\in C}w(e)
\prod_{f\in C'}w(f).
\tag{13}
\]

Then (11) implies the crude but exact support bound

\[
\boxed{
\sum_{\substack{C,C'\\
H(C)=H(C')\\
\nu(C)=\nu(C')}}
W(C,C')
\le
M^{o(1)}\,\beta\,\mu^7.
}
\tag{14}
\]

Indeed, fix any seven decorated transitions.  Their total product weight
sums to at most \(\mu^7\); the final transition has only \(M^{o(1)}\)
completions and hence total weight at most \(M^{o(1)}\beta\).

Equation (14) is intentionally **not** advertised as the final scalar
normalization.  On the real two-port carrier the useful row weights are
center-coupled, and replacing them by one global \((\beta,\mu)\) pair may be
far too crude.

The point of (14) is only that no additional algebraic or target-row
multiplicity remains once seven true decorated transitions are fixed.

---

## 6. Relation to checkpoint 18

Checkpoint 18 gives the lower bound

\[
\mathcal E_{H,\nu}
\ge
n^{16\delta-o(1)}.
\tag{15}
\]

This checkpoint proves that a large value of that collision energy cannot be
explained by a thick eighth-edge closing fibre.

Therefore the only possible remaining power loss lies in how often the same
physical center/prefix data are replicated while the first seven transitions
are summed.

This is exactly the operator-typing issue already isolated by the two-port
normal form

\[
M=XDY.
\]

The local arithmetic side is now complete for the joint-collision object.

---

## 7. Updated frontier

For the genuine signed route we now have:

1. hard scalar failure \(\Rightarrow\) polynomial joint
   \((H,\nu)\)-collision energy: **PROVED**;
2. fixed seven decorated transitions \(\Rightarrow\)
   \(M^{o(1)}\) eighth-edge completions: **PROVED here**;
3. target-row / crossed-level completion multiplicity: **PAID inside (11)**;
4. only unresolved quantity: **center/prefix replication in the first seven
   summed coordinates with the original reciprocal row weights**.

The next verifier step should therefore work directly on the exact two-port
factorization and bound the joint-collision form using its center-state
Hilbert norm.  Reopening voltage/holonomy algebra would duplicate solved
work.
