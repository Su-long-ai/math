# C03 checkpoint 115 — the terminal broad-shift star forces near-maximal one-port energy and small doubling

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED structural inverse after C01's broad-shift theorem. Scalar eighth remains OPEN at physical classification of the resulting low-doubling one-port label sets.

C03 checkpoint 114 proves, without selecting a single absolute shift, that a broad critical shift set forces large self-relative energy on the participating one-port label measures.

C01 now strengthens the terminal star drastically:

for every near-maximal partner \(f\),
\[
|\mathcal A_f|=K^{1-o(1)},
\tag{1}
\]
and every
\[
a\in\mathcal A_f
\]
satisfies
\[
A_f(a),B_f(a)=K^{1-o(1)}.
\tag{2}
\]

Insert (1)–(2) into checkpoint 114.

The left cross-correlation has
\[
\boxed{
\|A_f\|_2^2
\ge
K^{3-o(1)}.
}
\tag{3}
\]

Likewise
\[
\boxed{
\|B_f\|_2^2
\ge
K^{3-o(1)}.
}
\tag{4}
\]

The physical one-port point-fibre theorem gives maximal label multiplicity only
\[
D=M^{o(1)}.
\]
Hence every one-port self-energy is at most
\[
K^{3+o(1)}.
\]

The correlation identity
\[
\|A_f\|_2^2
\le
\sqrt{
E_G(L_{e_0})E_G(L_f)
}
\]
therefore forces **both** factors, not merely one, to be near maximal:
\[
\boxed{
E_G(L_{e_0}),
E_G(L_f)
=
K^{3-o(1)}.
}
\tag{5}
\]

Similarly,
\[
\boxed{
E_G(R_{e_0}),
E_G(R_f)
=
K^{3-o(1)}.
}
\tag{6}
\]

Thus every power-dominant CP73 partner lives in a terminal configuration where all four participating one-port label measures are near-extremal for group-relative energy.

After removing the \(M^{o(1)}\) point multiplicity, each support has size
\[
K^{1-o(1)}
\]
and additive/multiplicative group energy
\[
K^{3-o(1)}.
\]

Balog--Szemerédi--Gowers / Ruzsa therefore yields, on every one of the four ports, a subset
\[
Y
\]
with
\[
\boxed{
|Y|=K^{1-o(1)},
\qquad
|YY^{-1}|=K^{1+o(1)}.
}
\tag{7}
\]

So the terminal absolute-shift obstruction can now be retyped as:

\[
\boxed{
\text{a synchronized exact-}h\text{ physical one-port label set with
near-full mass and subpower doubling in }
G_q=\mathbf F_q\times\mathbf F_q^\times.
}
\tag{8}
\]

This is much stronger than “there are many possible \(a_f\)”.

The remaining task is not another shift-selection argument. It is to classify or pay a **physical low-doubling all-boundary label image** under the exact-level companion / CRT constraints.

---

## 1. C01's quantitative broad-shift input

Use C01 checkpoint c01-critical-star-broad-absolute-shift-menu.md.

Write
\[
D_0=M^{o(1)}
\]
for the one-port point-fibre loss and
\[
L=K^{o(1)}
\]
for the terminal stability loss.

For every retained partner \(f\), C01 defines
\[
\mathcal A_f
=
\left\{
a:
A_f(a)\ge K/L^2,\quad
B_f(a)\ge K/L^2
\right\}
\]
and proves
\[
\boxed{
|\mathcal A_f|
\ge
\frac{K}{2LD_0^2}
=
K^{1-o(1)}.
}
\tag{9}
\]

Therefore
\[
\begin{aligned}
\|A_f\|_2^2
&=
\sum_a A_f(a)^2\\
&\ge
|\mathcal A_f|
(K/L^2)^2\\
&\ge
\boxed{
K^{3-o(1)}.
}
\end{aligned}
\tag{10}
\]

The same calculation gives (4).

---

## 2. Universal upper bound for one-port self-energy

Let
\[
\mu
\]
be any one-port label measure in the terminal book.

Its total mass is
\[
\|\mu\|_1=K^{1+o(1)}.
\tag{11}
\]

The physical one-port point-fibre theorem gives
\[
\|\mu\|_\infty\le D_0=M^{o(1)}.
\tag{12}
\]

Hence
\[
\|\mu\|_2^2
\le
\|\mu\|_\infty\|\mu\|_1
\le
K^{1+o(1)}.
\tag{13}
\]

Young gives
\[
\|\mu*\widetilde\mu\|_2
\le
\|\mu\|_1\|\mu\|_2.
\]

Therefore
\[
\boxed{
E_G(\mu)
:=
\|\mu*\widetilde\mu\|_2^2
\le
K^{3+o(1)}.
}
\tag{14}
\]

This is the near-maximal scale.

---

## 3. Both members of a correlated pair are near maximal

Checkpoint 114 gives
\[
\|A_f\|_2^2
\le
\sqrt{
E_G(\mu_{e_0})E_G(\mu_f)
}.
\tag{15}
\]

By (10),
\[
\sqrt{
E_G(\mu_{e_0})E_G(\mu_f)
}
\ge
K^{3-o(1)}.
\tag{16}
\]

Each factor is at most
\[
K^{3+o(1)}
\]
by (14).

Suppose, for some fixed \(\epsilon>0\),
\[
E_G(\mu_{e_0})\le K^{3-\epsilon}.
\]
Then even with the other factor at its maximum,
\[
\sqrt{
E_G(\mu_{e_0})E_G(\mu_f)
}
\le
K^{3-\epsilon/2+o(1)},
\]
contradicting (16).

Thus
\[
\boxed{
E_G(\mu_{e_0})
=
K^{3-o(1)},
\qquad
E_G(\mu_f)
=
K^{3-o(1)}.
}
\tag{17}
\]

The right-port argument is identical.

So every terminal partner simultaneously forces near-maximal energy on:

- anchor left;
- partner left;
- anchor right;
- partner right.

---

## 4. Remove the subpower point multiplicity

Let
\[
S=\operatorname{supp}\mu.
\]

From
\[
\|\mu\|_1=K^{1+o(1)}
\]
and
\[
\|\mu\|_\infty\le D_0=M^{o(1)},
\]
\[
\boxed{
|S|\ge K^{1-o(1)}.
}
\tag{18}
\]

Also trivially
\[
|S|\le K^{1+o(1)}.
\]

Every unweighted relative-energy quadruple in \(S\) contributes at most
\[
D_0^4
\]
to the weighted energy.

Therefore
\[
E_G(S)
\ge
D_0^{-4}E_G(\mu)
=
\boxed{
K^{3-o(1)}.
}
\tag{19}
\]

Since
\[
|S|=K^{1+o(1)},
\]
this is
\[
\boxed{
E_G(S)
\ge
|S|^{3-o(1)}.
}
\tag{20}
\]

So the low-doubling inverse is present already on actual distinct label values, not only through repeated point multiplicity.

---

## 5. BSG consequence

Apply the standard Balog--Szemerédi--Gowers theorem in the finite abelian group
\[
G_q.
\]

From (20), there exists
\[
Y\subset S
\]
such that
\[
\boxed{
|Y|
\ge
|S|^{1-o(1)}
=
K^{1-o(1)}
}
\tag{21}
\]
and
\[
\boxed{
|YY^{-1}|
\le
|Y|^{1+o(1)}
=
K^{1+o(1)}.
}
\tag{22}
\]

By standard Ruzsa inequalities, all fixed signed product sets generated from \(Y\) also have subpower doubling loss.

Thus each terminal port contains a near-full physical label subset with genuine approximate-group structure.

No new spectral coordinate is introduced.

---

## 6. This identifies the abstract sharpness mechanism physically

C03 checkpoint 58 gives the abstract sharp model for the final boundary-coherence loss:

different boundary measures may be translates of one common \(p\)-point low-doubling direction, so autocorrelation erases the translations.

Checkpoint 115 shows that the current CP73/absolute-shift inverse actually forces the same qualitative phenomenon on the terminal physical port sets:

\[
\boxed{
\text{near-max critical double correspondence}
\Longrightarrow
\text{near-max group energy}
\Longrightarrow
\text{large low-doubling label subset}.
}
\tag{23}
\]

So low doubling is no longer merely an adversarial abstract model on this branch. It is a necessary inverse structure.

The missing theorem is to use the synchronized companion / exact-\(h\) arithmetic to decide whether such a physical low-doubling set can exist at power scale.

---

## 7. What current local theorems do not pay

The fixed-boundary one-port curve theorem proves Sidon-scale energy
\[
K^{2+o(1)}
\]
on every generic fixed boundary curve.

That does not contradict (20), because the terminal set is all-boundary.

C08 gives a finite-field all-boundary counterexample with a high-energy horizontal phase slice. So generic finite-field algebraicity alone also does not contradict (20).

Hence the next input must use what the C08 witness deliberately omits:

- every outer leaf is a full same-exact-\(h\) four-root record;
- the companion chord is present;
- the leaves lie in one synchronized two-prime CRT strip;
- the p-row pair and literal integer score provenance are fixed;
- the physical roots are globally private.

---

## 8. A sharper broad-shift routing

The C01 typing audit proposed:

1. critical shift-set rigidity;
2. broad-shift payment;
3. incidence-variety analysis.

Checkpoint 115 removes option 1 on the exponent-relevant CP73 star: C01 proves the shift set is necessarily broad.

So the current branch is now forced into:

\[
\boxed{
\textbf{physical low-doubling payment / classification}.
}
\tag{24}
\]

A successful theorem may take any of the following forms.

### Exact-carrier inverse
A \(K^{1-o(1)}\) low-doubling one-port label subset forces
\[
K^{1-\eta}
\]
physical records onto one bounded-degree characteristic-zero curve. C02's terminal cross-prime threshold then pays it.

### Exact companion dispersion
Show that the companion-record map sends a low-doubling label set to a second independent label with product growth
\[
K^{1+\sigma},
\]
contradicting simultaneous criticality.

### Physical countermodel
Construct a synchronized exact-\(h\), fixed-p-row, root-private book whose one-port label image has
\[
E_G=K^{3-o(1)}.
\]
That would prove the absolute-shift spectral route genuinely sharp and force the proof into integer-carry geometry.

---

## 9. Relation to the rainbow carry branch

The same low-doubling structure may also attack checkpoint 113's missing fixed carry-word realization bound.

If the outer boundary realizations of a fixed carry word range inside one approximate-group direction \(Y\), then the translation-matching sharpness model becomes physically plausible.

If the companion arithmetic forbids such a direction, it simultaneously:

- pays the broad absolute-shift star;
- improves fixed carry-word boundary multiplicity;
- and strengthens the \(m=0\) rainbow-energy route.

Thus the absolute-shift and rainbow branches have now converged on one exact terminal question.

---

## 10. Verdict

**PROVED:** every terminal near-max partner forces all participating one-port label measures to have near-maximal relative energy \(K^{3-o(1)}\).

**PROVED:** after removing subpower point multiplicity, each contains a \(K^{1-o(1)}\)-size subset with subpower group doubling.

**NEXT:** classify/pay synchronized exact-\(h\) physical low-doubling one-port label sets.
