# Adversarial verifier — weighted cycle extraction survives, but cycle \(L^1\) cannot be fed coefficientwise into the B09 \(L^2\) energy

**Audited main:** integrator-row-normalized-weighted-cycle-extraction.md and b09-a02-two-transition-hilbert-unitary-placement.md.  
**Status:** both the reciprocal-row weighted cycle extraction and the full two-transition literal B09 Hilbert placement are correctly normalized. Their remaining composition is genuinely nontrivial. In particular, orthogonalizing physical cycles first and then applying the quadratic B09 square-function loses the cycle-support size.

The latest signed branch now has two strong, compatible pieces.

For one exact nonzero level \(t\), the physical record graph with native edge weight
\[
w_e=N_{g(e)}^{-1}
\]
has
\[
W_t=\sum_e w_e=M^{-o(1)}A_t,
\]
and for a suitable fixed \(k\),
\[
\boxed{
\sum_{C\in\mathcal C_{2k}}
\prod_{e\in C}w_e
\ge
M^{-o(1)}
\left(\frac{A_t}{n}\right)^{2k}.
}
\tag{1}
\]

Separately, once a genuine closed physical carrier is already present, the full two-transition literal B09 coefficient obeys the normalized squared-energy bound
\[
\boxed{
\sum_{c,\chi,\xi}
\left\|
\frac{F_{\chi,\xi}(c)}
{p\sqrt{p-1}}
\right\|^2
\le
\frac{5M^{o(1)}}p
\sum_{\rm atoms}
\frac{|z_{\rm atom}|^2}{n^4N_gN_h}.
}
\tag{2}
\]

The opposite B09 character, opposite graph-gap phase and carry are genuine diagonal Hilbert unitaries, so there is no normalization objection to (2).

The remaining danger is the order in which (1) and (2) are combined.

---

## 1. Equation (1) is a weighted cycle \(L^1\) moment

For each extracted physical cycle put
\[
a_C:=\prod_{e\in C}w_e\ge0.
\]

Then (1) is a lower bound for
\[
\sum_C a_C.
\tag{3}
\]

If one now makes the cycles separate Hilbert coordinates before applying a quadratic energy theorem, the corresponding positive input becomes
\[
\sum_C a_C^2.
\tag{4}
\]

There is no lossless implication from (3) to (4).

Cauchy gives only
\[
\sum_Ca_C^2
\ge
\frac{(\sum_Ca_C)^2}{\#\mathcal C_{2k}},
\tag{5}
\]
and the cycle count can be polynomially large.

Thus the sentence
\[
\text{“many weighted cycles + B09 \(L^2\) gain”}
\]
is not yet a proof unless the same operator contraction produces the cycle moment before the cycles are separated.

---

## 2. Complete-bipartite extremizer

Take the complete bipartite graph
\[
K_{n,n}
\]
and put the same edge weight \(w>0\) on every edge.

Its total edge weight is
\[
W=n^2w.
\]

For every fixed \(k\), the number of ordered simple \(2k\)-cycles is
\[
\asymp_k n^{2k}.
\]

Every such cycle has amplitude
\[
a_C=w^{2k}.
\]

Therefore
\[
\sum_Ca_C
\asymp_k
n^{2k}w^{2k}
=
\boxed{
\left(\frac Wn\right)^{2k},
}
\tag{6}
\]
which exactly has the scale of the weighted Janzer lower (1).

But
\[
\sum_Ca_C^2
\asymp_k
n^{2k}w^{4k}.
\tag{7}
\]

Comparing with the square of (6),
\[
\frac{\sum_Ca_C^2}{(\sum_Ca_C)^2}
\asymp_k
n^{-2k}.
\tag{8}
\]

So the cycle mass can be maximally spread over \(n^{2k}\) physical cycles while fully saturating the weighted extraction theorem.

Any composition that first turns each cycle into an orthogonal coefficient loses exactly this support factor in the worst case.

This countermodel is purely about normalization/order. It does not refute the cubic B09 theorem or the arithmetic cycle extraction.

---

## 3. The same issue appears as a Schatten-rank obstruction

Let \(B\) be the weighted bipartite adjacency matrix. The all-closed-walk moment is
\[
\operatorname{tr}\bigl((BB^\ast)^k\bigr),
\tag{9}
\]
not the square of an enumerated list of cycle amplitudes.

For the constant complete-bipartite matrix,
\[
B=wJ,
\]
the matrix has rank one. Its cycle moment is large precisely because all closed walks are coherently carried by one singular direction.

A Hilbert--Schmidt estimate controls only
\[
\operatorname{tr}(BB^\ast).
\]
It does not automatically give the desired gain in (9) for \(k>1\).

This is the same structural warning as the old-prime fourth-rank extremizer, now at the weighted cycle interface.

---

## 4. Correct composition target

The B09 transform must be inserted **before** the physical cycle moment is expanded into separate cycles.

One acceptable target is a trace/Schatten inequality on the actual weighted edge operator:
\[
\boxed{
\mathbb E_{\chi,\xi}
\operatorname{tr}
\left[
\bigl(
T_{\chi,\xi}T_{\chi,\xi}^\ast
\bigr)^k
\right]
\le
\frac{M^{o(1)}}p
\,
\operatorname{tr}
\left[
\bigl(
TT^\ast
\bigr)^k
\right].
}
\tag{10}
\]

Equation (10) is schematic: the exact left/right state spaces must retain the opposite transition Hilbert coordinate and the physical cycle closure. Its purpose is to state the required moment order.

Equivalent successful forms include:

- a completely bounded / vector-valued extension of the one-edge \(5/p\) theorem to the \(2k\)-cycle trace;
- an operator-norm gain plus the existing HS estimate that interpolates to \(S_{2k}\);
- a positive-to-mixed transfer applied at the matrix level before the outer-anchor/cycle contraction;
- an effective-rank theorem on the weighted cycle operator.

What is not sufficient is a cycle-by-cycle application followed by Cauchy.

---

## 5. Reciprocal row weights themselves pass the verifier

The latest extraction correctly avoids the previous provenance loss.

After dyadicizing
\[
w\le w_e<2w,
\]
the simple edge count obeys
\[
m\ge W_0/(2w).
\]

Janzer gives
\[
\#\mathcal C_{2k}
\gtrsim
(m/n)^{2k}.
\]
Multiplying by the cycle weight \(w^{2k}\) cancels the dyadic edge scale:
\[
w^{2k}(m/n)^{2k}
\gtrsim
(W_0/n)^{2k}.
\]

So there is no hidden \(N_g\) loss in the weighted extraction itself.

Likewise the two-transition Hilbert embedding uses
\[
A_{\rm atom}
=
\sqrt{\frac1{n^4N_gN_h}}\,z_{\rm atom},
\]
and Parseval returns the original atom measure exactly once.

The live issue is solely the **moment order between these two valid theorems**.

---

## 6. Verifier verdict

**SURVIVES**

- row-normalized weighted simple-edge reduction;
- weighted conflict thinning;
- weighted Janzer cycle lower;
- original \(1/N_g\) provenance;
- full two-transition literal B09 diagonal-unitary placement;
- normalized \(5M^{o(1)}/p\) squared-energy theorem on a supplied closed carrier.

**FALSE SHORTCUT**

- enumerate the cycles as orthogonal Hilbert coordinates and infer a strong B09 comparison from the cycle \(L^1\) mass without paying cycle support/effective rank.

**UPDATED SIGNED P0**

Prove the B09 \(p^{-1}\) gain at the **trace/Schatten moment order before cycle expansion**, or prove a physical effective-rank/coherence theorem which makes the \(L^1\to L^2\) passage lossless enough.

No scalar-eighth closure is claimed.
