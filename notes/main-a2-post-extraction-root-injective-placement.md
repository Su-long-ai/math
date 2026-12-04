# A2 post-extraction root-injective placement: one native prime preserves a superlinear full-label word

**Status: PROVED same-carrier root-injective placement for the fixed-power top-dyad contradiction branch. Main scalar eighth remains OPEN.**

This note closes the current placement gate in the corrected B09 principal-graph
handoff.

The issue is the following.

The A2 top-dyad extraction first produces canonical endpoint-private witness
chains and, on a broad cubic word, \(K\gg n\) parallel-chain support. The
corrected B09 principal graph theorem has the useful physical codegree

\[
O_P(n)
\]

only when the **same physical ladder carrier** lies on a root-scale prime
support with global root residue multiplicity

\[
\rho_p=M^{o(1)}
\]

(and in particular \(\rho_p=1\)).

The repository already constructs, for a root-scale bank, random physical
subsets \(A_p\subset A\) which are globally injective in both signed raw-root
and signed cubic-score classes. What was not yet proved is that the already
extracted A2 canonical chains can be placed on one of those same supports
without destroying the top-word support.

They can.

The key is that the masks may be applied **after** the canonical A2
extraction. Every canonical chain has only \(O_m(1)\) pairwise distinct
physical roots. Averaged over the native-prime bank, every such fixed chain
survives a globally root-injective mask with probability \(n^{-o(1)}\),
uniformly in the chain. Therefore one can freeze a single prime and a
single mask which retain \(n^{-o(1)}\) of the total canonical-chain mass.
The fixed-power contradiction slack then re-pigeonholes to a surviving cubic
word with

\[
K'\ge n^{1+\delta/2-o(1)}.
\]

All of its parallel ladders lie on that same globally root-injective
support.

No scalar coefficient is reweighted. The operation only deletes canonical
physical chains.

---

## 1. Input: canonical A2 chains

Fix the top dyad

\[
U\asymp n^2.
\]

For one realizable three-transition cubic word

\[
\mathbf D=(D_0,D_1,D_2),
\qquad D_j\ne0,
\]

let

\[
\mathscr L(\mathbf D)
\]

be the exact full-label support from
notes/integrator-parallel-full-label-common-level-bundles.md.

For every exact full-label word choose one of its already-existing canonical
actual private startups, including

* the endpoint-private witness chain
  \[
  \mathcal C
  =
  ((u_0,v_0),\ldots,(u_3,v_3));
  \]
* the five physical shore roots which realize the fixed cubic word
  \(\mathbf D\).

This is only a bounded canonical refinement: the top-support theorem already
records that the shore-root lift and all role choices have subpower
multiplicity.

Let

\[
\operatorname{Root}_\star(\mathcal C)
\]

be the set of **all distinct physical roots needed by that startup**, shore
roots and witness roots together.  Its size is bounded by one absolute
constant for the three-transition block; write

\[
\boxed{
R_\star
:=
|\operatorname{Root}_\star(\mathcal C)|
=O(1).
}
\tag{1}
\]

In particular it contains the eight pairwise distinct witness roots.
Nothing below changes the startup, its holes, or its canonical full-label
word.

Put

\[
K(\mathbf D)=|\mathscr L(\mathbf D)|.
\]

The top-dyad support theorem gives

\[
\mathfrak S_U
\le
M^{o(1)}
\sum_{\mathbf D}K(\mathbf D),
\tag{2}
\]

and the number of realizable \(\mathbf D\)'s is at most

\[
\boxed{n^5.}
\tag{3}
\]

---

## 2. The globally injective root-scale mask

Use the root-scale prime bank and the mask construction from

notes/support-bank-equalized-global-root-injective-two-prime-supply.md.

Let

\[
\mathcal P
\]

be one typical bank, with

\[
|\mathcal P|\gg n/\log n.
\]

Before the mask is sampled, restrict this bank to the fixed B09-good
congruence class (for example the already-used \(p\equiv11\pmod{12}\)
sub-bank) and delete the finite cubic-dependent exceptional primes.  The
root-injective supply theorem explicitly permits such a predeclared
positive-density sub-bank, so the same lower \(|\mathcal P|\gg n/\log n\)
survives up to constants.

Write

\[
B=\lceil(\log(2n))^3\rceil.
\tag{4}
\]

For every physical root \(x\), the construction declares \(x\) admissible
at all but

\[
O(n/B)
\tag{5}
\]

bank primes.

At an admissible prime \(p\), the two signed partitions are

\[
x\mapsto\{\pm x\}\pmod p,
\qquad
x\mapsto\{\pm P(x)\}\pmod p.
\]

One representative is chosen independently in every nonempty class of each
partition and an independent acceptance coin is then applied.

If \(x\) is admissible at \(p\), its conditional inclusion probability is

\[
\frac{|\mathcal P|}
{2G_xB^2},
\tag{6}
\]

where

\[
|\mathcal P|/2\le G_x\le|\mathcal P|.
\]

Hence

\[
\boxed{
\frac1{2B^2}
\le
\Pr(x\in A_p\mid p,\ x\text{ admissible})
\le
\frac1{B^2}.
}
\tag{7}
\]

Every resulting \(A_p\) is globally injective in the signed raw-root
partition, hence in particular

\[
\boxed{
\rho_p
=
\max_{\bar x\in\mathbf F_p}
|\{x\in A_p:x\equiv\bar x\pmod p\}|
=1.
}
\tag{8}
\]

---

## 3. A fixed canonical chain is good at almost every bank prime

Fix one canonical startup \(\mathcal C\) with its
\(R_\star=O(1)\) distinct required roots.

There are two kinds of bad bank primes.

### 3.1 Inadmissible-root primes

By (5), the union over the \(R_\star=O(1)\) roots has size at most

\[
O(R_\star n/B)
=
O(n/B).
\tag{9}
\]

Relative to

\[
|\mathcal P|\gg n/\log n,
\]

this is

\[
O(\log n/B)
=
O((\log n)^{-2})
=
o(1)
\tag{10}
\]

of the bank.

### 3.2 Signed class collisions inside the chain

For two distinct physical roots \(x\ne y\), a signed raw-root collision
requires

\[
p\mid x-y
\quad\text{or}\quad
p\mid x+y.
\]

A signed score collision requires

\[
p\mid P(x)-P(y)
\quad\text{or}\quad
p\mid P(x)+P(y).
\]

After the fixed positive monotone-tail reduction, every displayed integer is
nonzero whenever it occurs as a relevant distinct signed class comparison.
All have polynomial height \(n^{O(1)}\).

A nonzero polynomial-height integer has only \(O_P(1)\) prime divisors in a
fixed root-scale interval. Since the startup has only \(O(1)\) distinct root pairs,
the total number of bank primes producing any signed class collision inside
\(\mathcal C\) is

\[
O_P(1).
\tag{11}
\]

The same divisor argument also removes, for this fixed chain, the finitely
many bank primes dividing any of its three nonzero cubic increments
\(D_0,D_1,D_2\) or any of its four nonzero witness scores
\(d_0,d_1,d_2,d_3\).  Thus the local fixed-level B09 state remains
nonzero modulo the selected prime.

Combining these exclusions with (10)--(11), every fixed canonical chain is
**good** at

\[
\boxed{
(1-o(1))|\mathcal P|
}
\tag{12}
\]

bank primes, uniformly in the chain.

Standard finite B09 zero-denominator / derivative exceptional conditions
which depend only on one fixed chain may likewise be added to the bad-prime
list whenever they are represented by a nonzero polynomial-height integer.
Pair-dependent B09 denominator failures are not claimed to disappear from
the whole ladder graph; they remain on the repository's already-separated
degenerate-chart ledgers.

---

## 4. Uniform joint survival probability of one whole chain

Fix a good prime \(p\) for \(\mathcal C\).

Its distinct required roots lie in distinct classes in **both** signed
partitions. Therefore all class-representative draws involved by those roots
are independent, and the final acceptance coins are also independent.

Using (7),

\[
\boxed{
\Pr\bigl(
\operatorname{Root}_\star(\mathcal C)\subset A_p
\mid p\text{ good for }\mathcal C
\bigr)
\ge
(2B^2)^{-R_\star}.
}
\tag{13}
\]

Average also over \(p\in\mathcal P\). By (12),

\[
\boxed{
\Pr_{p,\mathrm{mask}}
\bigl(
\operatorname{Root}_\star(\mathcal C)\subset A_p
\bigr)
\ge
(1-o(1))(2B^2)^{-R_\star}
=
n^{-o(1)}.
}
\tag{14}
\]

The bound is uniform over all canonical A2 chains.

For any bounded block length the same proof applies with the bounded number
of all physical roots needed by the canonical startup.

---

## 5. Weighted thinning lemma

Let \(\mathscr C\) be any collection of canonical A2 chains and attach
arbitrary nonnegative weights

\[
w(\mathcal C)\ge0
\]

which are fixed before the prime/mask is sampled.

Let

\[
W_{\rm all}
=
\sum_{\mathcal C\in\mathscr C}w(\mathcal C).
\]

For one sampled \((p,A_p)\), let

\[
W_p
=
\sum_{\substack{\mathcal C\in\mathscr C\\
\operatorname{Root}_\star(\mathcal C)\subset A_p}}
w(\mathcal C).
\]

By linearity of expectation and (14),

\[
\mathbb E_{p,\mathrm{mask}}W_p
\ge
n^{-o(1)}W_{\rm all}.
\tag{15}
\]

Therefore some single bank prime and one single globally injective mask
satisfy

\[
\boxed{
W_p
\ge
n^{-o(1)}W_{\rm all}.
}
\tag{16}
\]

No independence between different chains is required.

This is why the thinning may be applied after the A2 extraction.

---

## 6. Preserve the fixed-power top-dyad contradiction mass

Assume the top startup branch carries a fixed-power excess

\[
\boxed{
\mathfrak S_{\rm top}
\ge
n^{6+\delta-o(1)}
}
\tag{17}
\]

for one fixed \(\delta>0\).

From (2),

\[
\sum_{\mathbf D}K(\mathbf D)
\ge
n^{6+\delta-o(1)}.
\tag{18}
\]

Apply the weighted thinning lemma with one unit weight on every canonical
full-label chain.

There is one single root-scale prime \(p\) and one single globally
root-injective \(A_p\) for which, writing

\[
K_p(\mathbf D)
=
\#\{
\mathcal C\in\mathscr L(\mathbf D):
\operatorname{Root}_\star(\mathcal C)\subset A_p
\},
\]

we have

\[
\boxed{
\sum_{\mathbf D}K_p(\mathbf D)
\ge
n^{6+\delta-o(1)}.
}
\tag{19}
\]

Here the \(n^{-o(1)}\) mask cost has been absorbed into the exponent.

---

## 7. The mask cannot disperse all large words

There are at most \(n^5\) realizable cubic words.

The total retained support of words satisfying

\[
K_p(\mathbf D)
<
n^{1+\delta/2}
\]

is at most

\[
n^5\,n^{1+\delta/2}
=
n^{6+\delta/2}.
\tag{20}
\]

This is power-smaller than (19).

Therefore a \(1-o(1)\) power fraction of the retained canonical-chain support
in (19) lies on words with

\[
\boxed{
K_p(\mathbf D)
\ge
n^{1+\delta/2-o(1)}.
}
\tag{21}
\]

In particular at least one such word exists on the **same frozen**
root-injective prime support.

This recovers exactly the polynomial slack required by the conditional
principal-graph KST theorem.

---

## 8. Parallel ladders remain on the same root-injective support

Fix a retained word satisfying (21) and put

\[
K'=K_p(\mathbf D).
\]

Every retained canonical chain is literally a chain in \(A_p\).

The root-conflict estimate from the parallel-chain theorem still applies:

\[
O(K'nM^{o(1)})
\]

ordered chain pairs share a physical root or have equal initial score.

Since

\[
K'\ge n^{1+\delta/2-o(1)},
\]

this is \(o(K'^2)\).

Hence

\[
\boxed{
K'^{\,2-o(1)}
}
\tag{22}
\]

ordered pairs generate genuine endpoint-disjoint parallel common-level
bundles.

Every root in every one of these bundles belongs to the same \(A_p\).
Therefore the B09 prime on this carrier has

\[
\boxed{\rho_p=1.}
\tag{23}
\]

This is exactly the missing hypothesis in the corrected finite-field
principal codegree theorem.

---

## 9. Consequence for the corrected B09 principal graph

At one ladder position, thin canonical chains to distinct physical local
transitions at the already-proved \(M^{o(1)}\) cost.

Let

\[
N\ge K'M^{-o(1)}.
\]

On the generic finite-field branch, the corrected common-neighbour theorem
now has

\[
L_p\ll_P n
\]

because \(\rho_p=1\). Hence Kővári--Sós--Turán gives

\[
e(G_{p,\rm prin})
\ll
M^{o(1)}
\left(
N^{3/2}n^{1/2}+N
\right).
\tag{24}
\]

Using \(N\ge n^{1+\delta/2-o(1)}\),

\[
\boxed{
\frac{e(G_{p,\rm prin})}{N^2}
\ll
n^{-\delta/4+o(1)}
}
\tag{25}
\]

outside the dimension-two modular correspondence branch.

Thus the conditional fixed-power principal deficit is restored on an
**actual same-carrier root-injective A2 word**, rather than assumed from an
unrelated positive source.

The modular correspondence alternative remains modular; no
characteristic-zero exactification is claimed.

---

## 10. Proof-order audit

The placement is legal because the order is

\[
\text{original scalar excess}
\to
\text{actual A2 canonical chains}
\to
\text{choose }(p,A_p)\text{ by positive thinning}
\to
\text{parallel ladders}
\to
\text{B09 modular graph}.
\]

The prime/mask never inspects an unread target completion.

The chain identities and exact full-label words are fixed **before** the mask
is sampled.

No new coefficient is introduced. A retained chain has precisely its
original physical identity and any original weight it had before thinning.

The theorem therefore avoids the two known invalid moves:

1. selecting a convenient prime after seeing one target answer;
2. replacing the A2 carrier by a separately generated root-injective scalar
   corpus and assuming the two carriers coincide.

---

## 11. Remaining normalization gates

This theorem closes the corrected handoff's same-carrier
root-injectivity requirement.

It does **not** by itself close the scalar eighth moment.

### 11.1 Haar baseline

Even (25) does not automatically give a nonprincipal character lower.
At \(p\asymp n\), the Haar principal density is

\[
1/(p-1)\asymp n^{-1},
\]

while \(n^{-\delta/4}\) is generally larger for small \(\delta\).

A centered second physical coordinate is still needed unless the principal
density is separated from the Haar baseline.

### 11.2 Modular rank-one correspondence

If the finite-field two-reference variety has a dimension-two component,
the corrected principal theorem yields only the modular rank-one laws

\[
U(a)V(b)=c\pmod p,
\qquad
\bar\varphi(a,b)=A(a)B(b)\pmod p.
\]

No exact characteristic-zero carrier follows from one prime.

That branch still needs either a second independent modulus on the same
physical atoms or a direct finite-field payment.

---

## 12. Verdict

**PROVED**

\[
\boxed{
\text{fixed-power top A2 excess}
\Longrightarrow
\text{one same-carrier globally root-injective B09 prime}
}
\]

with a retained cubic word satisfying

\[
K'\ge n^{1+\delta/2-o(1)}
\]

and therefore \(K'^{2-o(1)}\) genuine parallel ladders on that same support.

Consequently the corrected \(\rho_p=1\) B09 codegree/KST theorem is legally
available on the actual excess-carrying A2 carrier.

**STILL OPEN**

- centered/Haar-normalized nonprincipal transfer;
- the dimension-two modular rank-one correspondence branch;
- the final scalar eighth theorem.


---

## 13. Relation to the pre-mask density-retention theorem

The main branch now also contains
notes/integrator-root-injective-private-necklace-compatibility.md.

That theorem studies the opposite proof order:

\[
\text{mask a hard graph first}
\to
\text{rerun the induced-necklace extraction}.
\]

It correctly needs a retained-edge fraction of about
\(n^{-\delta/32+o(1)}\).

The present theorem does **not** require that localization.  Its order is

\[
\text{extract the genuine private startup in the full original graph}
\to
\text{freeze one canonical finite-root realization}
\to
\text{apply the root-injective mask only as a final thinning}.
\]

All holes were already certified against the full original difference set
before the mask was sampled.  Deleting other chains or roots cannot create a
new arithmetic assertion.

Because \(\operatorname{Root}_\star(\mathcal C)\) includes both the
witness roots and the physical shore roots, every retained startup, its
holes, and every later parallel B09 ladder use roots from the same
root-injective set.

Thus the two results are complementary:

* pre-mask extraction needs a hard-graph density-retention theorem;
* post-extraction thinning needs only the bounded-root survival lemma proved
  here.

For the already-established top A2 canonical startup family, the latter
bypasses the remaining density-retention gate.

---

## 14. Fixed-arity simultaneous root-injective placement

The same argument is not restricted to one prime.

Fix an integer

\[
J=O_P(1).
\]

Choose \(J\) distinct primes

\[
p_1,\ldots,p_J
\]

from \(J\) disjoint positive-density sub-banks of the same root-scale
interval (or sample without replacement from one bank), and generate the
globally injective masks

\[
A_{p_1},\ldots,A_{p_J}
\]

independently.

For one fixed canonical chain, Section 3 shows that in each bank all but an
\(o(1)\)-fraction of primes are good.  Conditional on good primes, Section 4
gives whole-chain survival probability at least

\[
(2B^2)^{-8}
\]

per mask.

Therefore the probability that the same chain survives **all** \(J\) masks is

\[
\boxed{
(1-o(1))(2B^2)^{-R_\star J}
=
n^{-o(1)}
}
\tag{26}
\]

because \(J\) is fixed.

Apply linearity of expectation exactly as in Section 5.  On the fixed-power
top contradiction branch there exist \(J\) distinct root-scale primes and
\(J\) masks such that the common intersection

\[
A^\star
=
A_{p_1}\cap\cdots\cap A_{p_J}
\tag{27}
\]

retains

\[
n^{6+\delta-o(1)}
\]

total canonical-chain support.  Repeating Section 7 yields a single cubic
word satisfying

\[
\boxed{
K^\star(\mathbf D)
\ge
n^{1+\delta/2-o(1)}
}
\tag{28}
\]

inside \(A^\star\).

For every \(i\),

\[
\boxed{\rho_{p_i}(A^\star)=1.}
\tag{29}
\]

Thus the **same physical A2 word and the same canonical chains** are
root-injective at every prime in the fixed tuple.

---

## 15. Legal multi-prime exactification interface for a fixed selector

Let

\[
\mathcal H_{\mathbf Z}(\mathcal A)
\]

be any fixed cleared integer B09 principal / rank-one selector evaluated on
one fixed physical atom tuple \(\mathcal A\), after all denominators have
been retained as nonzero.

Because the cubic is fixed and all physical roots have polynomial height,

\[
\boxed{
|\mathcal H_{\mathbf Z}(\mathcal A)|
\le
M^{C_P}
=
n^{O_P(1)}
}
\tag{30}
\]

for one constant \(C_P\) depending only on the fixed rational formula and
the polynomial-height regime.

Suppose the **same physical tuple** \(\mathcal A\subset A^\star\) satisfies
the modular selector at every chosen prime:

\[
\mathcal H_{\mathbf Z}(\mathcal A)
\equiv0\pmod{p_i}
\qquad
(1\le i\le J).
\tag{31}
\]

The primes are distinct, hence

\[
\prod_{i=1}^Jp_i
\mid
\mathcal H_{\mathbf Z}(\mathcal A).
\]

Choose \(J\) once and for all large enough that, in the fixed polynomial
height regime,

\[
\prod_{i=1}^Jp_i
>
2M^{C_P}.
\tag{32}
\]

Then (30)--(32) force

\[
\boxed{
\mathcal H_{\mathbf Z}(\mathcal A)=0
}
\tag{33}
\]

as an exact characteristic-zero equality.

This is the legal form of cross-prime exactification.

It does **not** assert that a dimension-two modular component selected at
\(p_1\) automatically contains the same physical tuples at
\(p_2,\ldots,p_J\).  That common-tuple incidence is still an arithmetic
question.

What (26)--(33) remove is the carrier-placement obstruction: if a later
argument supplies repeated modular rank-one incidence on the same physical
atoms at a fixed number of independent primes, all those primes can now be
taken on one common root-injective A2 carrier and the resulting selector can
be exactified without changing the chains.
