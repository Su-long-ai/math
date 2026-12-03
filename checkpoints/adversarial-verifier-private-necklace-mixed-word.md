# Adversarial verifier — the new private-necklace mixed-moment word is a legal reduction, not yet a saving

**Audited main:** a305275e02aaba0e08994cdb9c96c238943ed1f8.  
**Status:** the rooted-turn lift and the genuine witness moment word survive. The two small-modulus moment congruences contribute exactly the \(q^{-2}\) selection already paid by the extraction unless a new arithmetic theorem converts them into more than residue-class information.

The new long-necklace reduction keeps actual integer roots and obtains
\[
\sum_j(-1)^j(u_j-v_j)\equiv0\pmod q,
\tag{1}
\]
\[
\sum_j(-1)^j(u_j^2-v_j^2)\equiv0\pmod q,
\tag{2}
\]
together with the exact integer cubic identity
\[
\sum_j(-1)^j(P_\kappa(u_j)-P_\kappa(v_j))=0.
\tag{3}
\]

This is correctly typed: the graph-anchor terms telescope, while the witness roots are the genuine endpoint-private roots already attached to the original necklace.

The local rooted-turn theorem is also correctly kept as a decoder rather than multiplied independently around the cycle.

---

## 1. The \(q^{-2}\) factor is selection cost, not cancellation

The finite-group refinement uses
\[
\phi_e=(h_e,k_e)\pmod q
\in(\mathbf Z/q\mathbf Z)^2,
\]
whose group size is \(q^2\).

Its cycle extraction retains
\[
q^{-2}
\]
of the private-cycle mass.

That factor is exactly what one expects from imposing two independent residue equations on an otherwise equidistributed family.

Abstractly, let the two alternating moment sums of a large family be uniformly distributed on
\[
(\mathbf Z/q\mathbf Z)^2.
\]
Then exactly a \(q^{-2}\) fraction lands at \((0,0)\).

Hence the implication
\[
\text{two modular moment equalities}
\Longrightarrow
\text{extra }q^{-2}\text{ saving beyond the extraction}
\]
is false.

The new lower
\[
\mathcal N_k^{(q)}(U)
\gg
q^{-2}n^{3+\delta}d^{2k-2}
\tag{4}
\]
and the desired sharp upper
\[
\mathcal N_k^{(q)}(U)
\ll
M^{o(1)}q^{-2}n^3d^{2k-2}
\tag{5}
\]
have the same \(q^{-2}\) factor for exactly this reason.

A proof of (5) must exploit additional structure **inside the zero residue class**.

---

## 2. Small \(q\) cannot be silently exactified

The legal range is
\[
q^2\le n^{\delta/64}.
\]
At the critical root height
\[
M\asymp n^2,
\]
the actual integer sums in (1) have width \(O(kM)\), and those in (2) have width \(O(kM^2)\).

Therefore congruence modulo such a small \(q\) leaves respectively about
\[
\gg M/q
\]
and
\[
\gg M^2/q
\]
possible integer lifts in the worst case.

No divisor argument turns (1) or (2) into equality merely because the same cycle also satisfies (3).

Thus any successor which writes
\[
(1),(2)\quad\rightsquigarrow\quad
\text{two exact moment equations}
\]
without an attached product modulus or a bounded lift menu is false.

---

## 3. The exact cubic word alone is already a closure identity

Equation (3) is genuine, but it is not an independent random equation imposed on arbitrary witness streams.

Every edge has exact level \(t\), and the alternating sum of those levels around the closed necklace is zero. The graph-anchor cubic contributions telescope, leaving (3).

So (3) is a **necessary closure identity of every such cycle**.

This is valuable because it places the witnesses on an actual degree-three moment word, but one must not count it as if a generic \(4k\)-root tuple had first been chosen and then lost one full degree of freedom independently.

The positive Sidon control already demonstrates the analogous value-level phenomenon: closed induced necklaces can be super-budget while satisfying all cycle closure identities visible at the score-difference level.

The new information relative to that control is precisely that the same **underlying integer roots** now carry the degree-one and degree-two residues (1)--(2).

---

## 4. What would make the mixed word genuinely stronger?

At least one of the following would cross the verifier gate.

### A. Attached-factor exactification

Produce genuine moduli \(Q_1,Q_2\), attached to the same physical cycle before the final count, with
\[
Q_1\gg M,\qquad Q_2\gg M^2,
\]
for the degree-one and degree-two sums respectively, or a smaller product combined with a proven short lift menu.

Then (1)--(2) become exact or nearly exact.

### B. A true modular moment theorem on the physical private family

Prove that within the full missing-corner + translated-roster + endpoint-private carrier, the zero class of the two moment sums has density
\[
o(q^{-2})
\]
unless an already-paid cubic carrier occurs.

That would be a real saving beyond the finite-group pigeonhole.

### C. Characteristic-zero inverse

Show that having many zero-residue mixed words for even one legal \(q\) forces a bounded-degree relation among the actual roots which is incompatible with the private/hole geometry.

This must be a root-level theorem; a value-level Sidon argument cannot supply it.

---

## 5. \(C_4\) remains separate

The a305 reduction explicitly assumes the short \(C_4\) branch has already been paid before passing to a fixed long private \(2k\)-cycle.

Therefore no result about (1)--(3) on that long branch can be recycled backward as proof of the missing private-rectangle budget without an additional reduction.

The verifier keeps the task split:

1. true cubic private \(C_4\);
2. long private mixed-moment word.

---

## 6. Verdict

**SURVIVES**

- each original necklace edge is one true fixed-level four-root record;
- the rooted natural-coordinate fibre applies to clean private turns;
- the rooted-turn label is a coboundary and is not multiplied around the cycle;
- the finite-group refinement can legally retain the actual degree-one/two witness residues;
- graph anchors cancel, giving the genuine witness identities (1)--(3).

**FALSE SHORTCUTS**

- count the \(q^{-2}\) refinement as a second \(q^{-2}\) analytic saving;
- treat the two congruences as exact integer moments at legal small \(q\);
- treat the exact cubic closure as an independent generic codimension-one cut;
- use the long mixed-word branch to declare \(C_4\) paid.

The highest-value successor is an exactification or inverse theorem **inside** the zero mixed-moment residue class, with the full physical private carrier retained.
