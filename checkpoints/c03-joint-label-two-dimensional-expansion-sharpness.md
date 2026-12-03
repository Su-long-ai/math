# C03 checkpoint 53 — the missing \(p^{-1}\) is exactly two-dimensional joint-label expansion; separate voltage and phase diversity are insufficient

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED sharpness/no-go model for the final \(p^{-1}\) frontier. Scalar eighth remains OPEN.

C08 checkpoint 25 proves that, even with
\[
B_t\asymp D_t/n,
\qquad
J_t\asymp D_t/n^2,
\]
the current joint-collision architecture still needs one genuine factor
\[
p^{-1}=n^{-2+o(1)}.
\]

C08 checkpoint 26 proves that this factor cannot be obtained by reusing the normalization of the already-present voltage Fourier projector.

Checkpoint 53 identifies the exact combinatorial/spectral content of the missing factor.

> The final saving requires **two-dimensional expansion in the genuine joint label**
> \[
> (H,\nu)\in\mathbf F_p\times\mathbf F_p^\times.
> \]
> Large support in \(H\) alone and large support in \(\nu\) alone are not enough.

A graph
\[
\nu=f(H)
\]
can be perfectly rainbow in both coordinates, have all local pair-state fibres equal to one, and still use only \(p\) of the \(p(p-1)\asymp p^2\) joint cells. This exactly saturates the missing factor \(p\).

## 1. Abstract joint-label space

Let
\[
\mathcal G
=
\mathbf F_p\times\mathbf F_p^\times,
\qquad
|\mathcal G|=p(p-1)\asymp p^2.
\]

Think of its coordinates as the actual C08 word invariants
\[
(H,\nu).
\]

Let
\[
S
=
\{(h,f(h)):h\in\mathbf F_p\}
\subset\mathcal G
\tag{1}
\]
for any injection
\[
f:\mathbf F_p\to\mathbf F_p^\times
\]
after deleting/adjusting one value if necessary.

Then
\[
\boxed{|S|\asymp p.}
\tag{2}
\]

Yet both coordinate projections are maximally broad:
\[
\boxed{
|\pi_H(S)|\asymp p,
\qquad
|\pi_\nu(S)|\asymp p.
}
\tag{3}
\]

Moreover every vertical and horizontal fibre has size \(O(1)\):
\[
\boxed{
\sup_h |S\cap(\{h\}\times\mathbf F_p^\times)|
\le1,
}
\tag{4}
\]
\[
\boxed{
\sup_\eta |S\cap(\mathbf F_p\times\{\eta\})|
\le1.
}
\tag{5}
\]

Thus:

- voltage-rainbow;
- quotient-phase-rainbow;
- fixed-voltage fibre one;
- fixed-phase fibre one;

do **not** imply two-dimensional joint expansion.

## 2. Collision sharpness

Put equal positive mass
\[
m>0
\]
on every occupied joint cell in \(S\).

The total word mass is
\[
\Theta
=
|S|m
\asymp
pm.
\tag{6}
\]

The joint collision energy is
\[
\mathcal E
=
\sum_{(H,\nu)}M_{H,\nu}^2
=
|S|m^2
\asymp
pm^2.
\tag{7}
\]

Therefore
\[
\boxed{
\mathcal E
\asymp
\frac{\Theta^2}{p}.
}
\tag{8}
\]

The universal Cauchy lower using all
\[
p(p-1)\asymp p^2
\]
available joint cells is only
\[
\boxed{
\mathcal E
\ge
\frac{\Theta^2}{p^2}.
}
\tag{9}
\]

Hence the graph-support model is larger than the universal lower by exactly
\[
\boxed p.
\tag{10}
\]

This is the same factor identified as irreducibly missing in C08 checkpoint 25.

## 3. Local pair-state degree one is compatible with the sharp model

The missing \(p\) is not a local codegree phenomenon.

Let \(\mathcal C\) be any center-pair set and let
\[
U=V=\mathbf F_p^2
\]
be abstract pair-state spaces.

For every center pair \(c\in\mathcal C\), choose a bijection
\[
\pi_c:U\to V.
\]

Give an edge
\[
u\sim \pi_c(u)
\]
the joint label
\[
\ell_c(u)
=
\bigl(
u_1,\,
f(u_1)
\bigr)
\in S.
\tag{11}
\]

Then for every fixed center pair:

- every left pair state has exactly one right completion;
- every right pair state has exactly one left completion;
- the pair-state bipartite graph has
  \[
  \boxed{L_+=L_-=1;}
  \tag{12}
  \]
- every joint label still belongs to the \(p\)-point graph \(S\).

Thus even the strongest possible local Schur input
\[
\text{pair degree}=1
\]
does not force use of \(p^2\) joint labels.

This is the exact abstract sharpness model for the post-C01/C04 local closure.

## 4. Three-edge / seven-edge completion also does not remove the model

The same construction may be encoded as a quasigroup relation: all but one coordinate determine the final coordinate uniquely.

Therefore bounded three-edge completion, fourth-edge closing, or even unique missing-coordinate completion is compatible with (1).

This matches C07's Loomis--Whitney sharpness lesson:
local completion information controls fibre size inside one relation, but not the global number of relation labels used.

The missing theorem must therefore constrain **label support/correlation**, not another missing-coordinate fibre.

## 5. Consequence for the physical voltage-rainbow and phase-rich branches

C02 proves that one can construct a carrier with polynomially many distinct physical voltage residues.

C08 checkpoint 23 proves that a low-centered-Mellin hard level is polynomially broad in the physical quotient phase.

Checkpoint 53 shows that these two facts cannot simply be combined as
\[
|H|\text{ large}
\quad+\quad
|\nu|\text{ large}
\quad\Longrightarrow\quad
|(H,\nu)|\text{ quadratically large}.
\]

The implication is false even with fibre one in both projections.

The exact bad model is
\[
\boxed{
\nu=f(H).
}
\tag{13}
\]

Thus any successful synthesis must rule out a **functional/algebraic dependence** between the two physical invariants on the hard carrier.

## 6. Correct terminal-scale target

On the near-uniform branch, the required statement should have one of the following equivalent forms.

### Weighted joint-support expansion

For the actual two-port word measure,
\[
\boxed{
N_{\rm eff}(H,\nu)
:=
\frac{\Theta^2}
{\sum_{H,\nu}M_{H,\nu}^2}
\ge
p^{2-o(1)}.
}
\tag{14}
\]

This is the exact participation-ratio statement which yields the required \(p^{-1}\) improvement over the graph-support model.

### No heavy graph-of-function branch

For every function
\[
f:\mathbf F_p\to\mathbf F_p^\times
\]
in the relevant bounded-complexity physical class,
\[
\boxed{
\sum_{H}
M_{H,f(H)}
\le
p^{-c}
\Theta
}
\tag{15}
\]
for enough fixed \(c>0\), with the terminal target \(c=1-o(1)\) on the near-uniform lane.

A completely arbitrary \(f\) is too broad; the physical relation should force \(f\) into a bounded-degree algebraic/rational family if a large concentration exists.

### Fourier spectral flattening

Let
\[
\widehat M(\xi,\chi)
=
\sum_{H,\nu}
M_{H,\nu}
e_p(\xi H)\chi(\nu).
\]
Then the needed statement is an operator/entropy improvement beyond bare Plancherel:
nontrivial joint Fourier mass cannot concentrate on the one-dimensional annihilator pattern corresponding to (13).

## 7. The physical opportunity

The actual labels are not arbitrary:

- \(H\) is the genuine level-weighted B04 voltage;
- \(\nu\) is the physical single B09 quotient holonomy;
- C08 checkpoints 15--16 prove that, for two fixed source chords, the joint target map
  \[
  d\mapsto
  \left(
  \mathcal W_{12}(d),
  \mathcal F_{12}(d)
  \right)
  \]
  has uniformly bounded fibres.

This is exactly the kind of algebraic independence absent from the abstract graph model.

However bounded fibres of one **same-target** map do not yet prove (14) for the full two-port word measure, where the two ports use independent target records.

The next useful theorem must promote that local algebraic independence to a **global two-port expansion/correlation bound**.

## 8. Stress test for every future \(p^{-1}\) claim

Any proposed final saving must be tested against the following model:

1. joint support lies on \(p\) points
   \[
   (H,f(H));
   \]
2. both coordinate projections are injective;
3. every local pair-state graph is a matching;
4. all missing-coordinate completion fibres are one;
5. joint collision energy is
   \[
   \Theta^2/p.
   \]

If the theorem's hypotheses do not exclude this model, it cannot supply the missing \(p^{-1}\).

## 9. Verdict

**REFUTED as sufficient inputs:**
- voltage diversity alone;
- quotient-phase diversity alone;
- both marginal diversities together;
- local constant pair codegree;
- unique fourth/eighth-edge completion.

**EXACT LIVE TARGET:**
prove genuinely two-dimensional weighted expansion of the physical
\[
(H,\nu)
\]
map, or rule out its concentration on a one-dimensional algebraic graph.

**NEXT:** identify the algebraic class of a hypothetical heavy relation
\[
\nu=f(H)
\]
on the genuine record-centered two-port carrier, and use the existing joint target-fibre theorem to show that such a relation forces one of the already-paid source/row/critical-phase resonances.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
