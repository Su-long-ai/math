# C08 checkpoint 18 — retain the physical character before voltage selection via joint collision energy

**Status: PROVED exact signed lower-bound reformulation.**

Checkpoint 17 verifies that the C08 hard exact level really reaches the A05
same-level cycle carrier without a maximal-band hypothesis.

Checkpoint 16 leaves one high-risk proof-order issue:

> the physical B09/A03 multiplicative character must be retained before the
> positive common-boundary / fixed-voltage extraction; it cannot be imposed
> afterwards for free.

This checkpoint gives a clean way to do exactly that.

The key observation is that one never needs to select a voltage first.
Every genuine closed word already has two deterministic physical invariants:

1. its multi-level B04 voltage
   \[
   H(C)\in\mathbf F_p;
   \]
2. its one-character B09 holonomy
   \[
   \nu(C)\in\mathbf F_p^\times
   \]
   on the live nonzero-phase chart.

Grouping the **positive physical word mass** simultaneously by \((H,\nu)\)
and applying additive \(\times\) multiplicative Plancherel produces a genuine
joint spectral energy before any character information is discarded.

For the current C08 lower bound
\[
\Theta\ge n^{2+8\delta-o(1)},
\]
the joint collision energy is at least
\[
\boxed{n^{16\delta-o(1)}}.
\]

Thus the signed-order problem can be reformulated as an upper bound for one
actual joint voltage/character collision energy. No post-hoc character
pigeonhole is required.

---

## 1. Physical closed-word mass

Work on the fully generic nonzero-phase branch after all already-paid
denominator / zero-phase / repeated-root deletions.

Let \(\mathcal C\) be the actual common-boundary closed-word family produced
by the C08 checkpoint-12 chain, with nonnegative physical weights
\[
w(C)\ge0.
\]
Write
\[
\Theta=\sum_{C\in\mathcal C}w(C).
\tag{1}
\]
Checkpoint 12 gives, on the hard scalar-failure branch,
\[
\boxed{\Theta\ge n^{2+8\delta-o(1)}}.
\tag{2}
\]

Every word \(C\) has one genuine multi-level voltage
\[
H(C)\in\mathbf F_p.
\tag{3}
\]
The live B09/A03 branch also gives one actual multiplicative-character
holonomy. With the physical product/conjugation convention fixed before
positivity, denote it by
\[
\nu(C)\in\mathbf F_p^\times.
\tag{4}
\]
For a four-edge rectangle this is the usual one-character cross-ratio
holonomy: averaging the physical character keeps exactly the words with
\(\nu=1\). No independent second character is introduced.

---

## 2. Joint physical cells

For
\[
H\in\mathbf F_p,\qquad \nu\in\mathbf F_p^\times,
\]
define the actual cell mass
\[
\boxed{
M_{H,\nu}
=
\sum_{\substack{C\in\mathcal C\\ H(C)=H,\ \nu(C)=\nu}}
w(C).
}
\tag{5}
\]
Then
\[
\boxed{\Theta=\sum_{H,\nu}M_{H,\nu}.}
\tag{6}
\]
This is a literal partition of the physical words. No Fourier variable has
yet been introduced.

Define the joint collision energy
\[
\boxed{
\mathcal E_{H,\nu}
=
\sum_{H\in\mathbf F_p}
\sum_{\nu\in\mathbf F_p^\times}
M_{H,\nu}^2.
}
\tag{7}
\]
This counts, with the original positive weights, ordered pairs of physical
closed words having the same voltage and the same one-character holonomy.

---

## 3. Exact additive × multiplicative Plancherel identity

For \(\xi\in\mathbf F_p\) and
\(\chi\in\widehat{\mathbf F_p^\times}\), define
\[
\boxed{
\mathcal F(\xi,\chi)
=
\sum_{C\in\mathcal C}
w(C)\,
e_p\!\bigl(\xi H(C)\bigr)\,
\chi\!\bigl(\nu(C)\bigr).
}
\tag{8}
\]
This uses exactly the two **physical** invariants of the word.

Expand the square and average over both genuine Fourier groups:
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2.
\tag{9}
\]
Additive orthogonality imposes \(H(C)=H(C')\), while multiplicative
orthogonality imposes \(\nu(C)=\nu(C')\). Therefore
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2
=
\sum_{H,\nu}M_{H,\nu}^2
=
\mathcal E_{H,\nu}.
}
\tag{10}
\]

This is an exact physical identity. The factor \(p^{-1}\) here is legitimate
because \(H(C)\) is an actual word invariant being grouped by equality;
unlike the rejected checkpoint-10 one-edge transform, no unconstrained
voltage coordinate is being Fourier-rescaled and then synthesized back.

Likewise the multiplicative character is the one actual A03/B09 character,
not an auxiliary second index.

---

## 4. The scalar lower bound forces polynomial joint spectral energy

There are exactly \(p(p-1)\) joint cells. By Cauchy applied to (6),
\[
\Theta^2
\le
p(p-1)
\sum_{H,\nu}M_{H,\nu}^2.
\]
Hence
\[
\boxed{
\mathcal E_{H,\nu}
\ge
\frac{\Theta^2}{p(p-1)}.
}
\tag{11}
\]

At the active first-prime scale,
\[
p=n^{2+o(1)}.
\tag{12}
\]
Insert (2):
\[
\mathcal E_{H,\nu}
\ge
\frac{n^{4+16\delta-o(1)}}{n^{4+o(1)}}.
\]
Therefore
\[
\boxed{
\mathcal E_{H,\nu}
\ge
n^{16\delta-o(1)}.
}
\tag{13}
\]
Equivalently, by (10),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2
\ge
n^{16\delta-o(1)}.
}
\tag{14}
\]

This lower bound is polynomial for every fixed \(\delta>0\).

---

## 5. Why this is stronger than fixed-voltage positive pigeonholing for the signed route

Checkpoint 12 first used
\[
\Theta=\sum_H\Theta_H
\]
and selected one voltage
\[
\Theta_{H_*}\ge\Theta/p.
\]
That is ideal for positive structural successors such as the fixed-edge book
or edge-disjoint fixed-voltage packing.

But once the character has been forgotten, one cannot afterwards require a
particular one-character holonomy at no cost.

Equations (10)--(14) give the correct signed alternative:
\[
\boxed{
\text{do not select }H\text{ first;}
\quad
\text{retain }(H,\nu)\text{ jointly in }L^2.
}
\tag{15}
\]

The resulting lower bound loses the full number of joint Fourier cells only
through the unavoidable Cauchy denominator \(p(p-1)\), and the
\(n^2\)-base already present in \(\Theta\) exactly cancels that critical
\(p^2\)-scale.

Thus no threshold such as \(\delta>1/4\) appears: (13) is still power-large
for arbitrarily small fixed \(\delta>0\).

---

## 6. Relation to C08 checkpoints 15--16

Checkpoints 15--16 prove that for two fixed live source chords, prescribing
simultaneously

- the genuine level-weighted voltage difference, and
- the physical one-character quotient holonomy

leaves only
\[
M^{o(1)}
\]
physical target chords.

That local theorem is precisely the kind of closing-fibre input needed to
upper-bound (7).

The important proof-order improvement here is that the upper-bound problem
may now start from the already-signed quantity (10). It no longer needs to
show that a positive fixed-voltage subfamily happened to retain character
cancellation.

So the live task is reduced from
\[
\text{positive carrier}\Rightarrow\text{recover character}
\]
to
\[
\boxed{
\text{upper-bound the genuine joint collision energy }
\mathcal E_{H,\nu}
\text{ using the constant joint closing fibre and true row weights.}
}
\tag{16}
\]

---

## 7. What is still missing

Equation (13) is a lower bound, not yet a contradiction.

A global upper bound must still account for possible replication of prefixes
or center states when two closed words are paired inside
\[
M_{H,\nu}^2.
\]

The local C08 joint fibre controls the closing target once the relevant
source/prefix data are fixed, but it does not by itself sum over all
prefixes.

Therefore the next exact verifier target is:

> factor the pair-of-closed-words collision counted by (7) through the
> existing two-port center state, and prove that the fixed
> \((H,\nu)\) closing multiplicity is \(M^{o(1)}\) **without copying a
> center/prefix into power-many states**.

If this succeeds, (13) is immediately incompatible with a subpower global
upper bound.

If it fails, the norm of that center/prefix replication map is the exact
remaining obstruction.

---

## 8. Updated dependency ledger

1. hard scalar failure \(\Rightarrow\Theta\ge n^{2+8\delta-o(1)}\):
   **PROVED**;
2. every word has physical \((H,\nu)\):
   **PROVED / definitional on the live branch**;
3. joint \((H,\nu)\) Plancherel identity (10):
   **PROVED here**;
4. polynomial joint spectral lower bound (13):
   **PROVED here**;
5. fixed-source joint voltage/holonomy fibre:
   **PROVED** (C08 checkpoints 15--16);
6. global center/prefix replication bound inside the joint collision energy:
   **OPEN**.

The signed proof-order issue has therefore been reduced to one explicit
operator/replication norm. Character retention itself is no longer the
obstruction.
