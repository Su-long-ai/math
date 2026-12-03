# C04 checkpoint 88 — popular absolute-shift correspondences force an exact-score trichotomy

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED deterministic coupling of CP73 popular group shifts to literal exact pair-score differences. Scalar eighth remains OPEN on the broad-shift and fixed-translation correspondence branches.

Checkpoint 87 shows that a popular translated one-port overlap is not rigid in the ambient target-chord surface.

The missing arithmetic input is that CP73 does **not** use arbitrary targets. Both endpoints of every correspondence edge are physical records from the same synchronized exact-\(h\) strip.

Let
\[
\mathcal B=\{R_C:C\in J\},
\qquad
|\mathcal B|=K,
\]
and let
\[
S(R_C)=S_C\in\mathbf Z
\]
be the true exact upper pair score of the strip record.

Because
\[
S_C\bmod q=C
\]
and q-columns are distinct, the map
\[
R_C\mapsto S_C
\]
is injective on the strip.

For every CP73 partner center-pair \(f\), the left popular-shift graph
\[
\mathcal A_f
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f\}
\]
has
\[
|\mathcal A_f|=K^{1-o(1)}.
\]

Colour every edge by the **literal exact outer score shift**
\[
\boxed{
U(s,s')
=
S(s')-S(s)\in\mathbf Z.
}
\tag{1}
\]

This produces a sharp deterministic trichotomy.

Fix any small constant
\[
0<\epsilon<1/10.
\]

On a \(K^{1-o(1)}\)-sized CP73 partner substar, at least one of the following holds.

### A. Broad exact-shift overlap

For \(K^{1-o(1)}\) partners \(f\), the effective exact-shift support of \(\mathcal A_f\) satisfies
\[
\boxed{
R_f^{\rm eff}
:=
\frac{|\mathcal A_f|^2}
{\sum_U m_f(U)^2}
\ge
K^\epsilon,
}
\tag{2}
\]
where
\[
m_f(U)
=
\#\{(s,s')\in\mathcal A_f:S(s')-S(s)=U\}.
\]

So the same popular group translation \(a_f\) is realized through a polynomial menu of literal exact score shifts.

### B. Exact-score low-doubling branch

The true strip score set
\[
\mathcal S=\{S_C:C\in J\}
\]
has
\[
\boxed{
E_+(\mathcal S)
\ge
K^{3-O(\epsilon)-o(1)}.
}
\tag{3}
\]

Hence integer Balog--Szemerédi--Gowers gives a physical subset
\[
\mathcal S'\subset\mathcal S,
\qquad
|\mathcal S'|
=
K^{1-O(\epsilon)-o(1)},
\]
with
\[
\boxed{
|\mathcal S'-\mathcal S'|
\le
K^{O(\epsilon)+o(1)}|\mathcal S'|.
}
\tag{4}
\]

This is the already-integrated exact-score structured carrier, now forced directly by the **absolute-shift correspondence star**.

### C. Fixed exact outer translation across many partners

There is one literal integer
\[
\boxed{U_*}
\]
and at least
\[
\boxed{
K^{\epsilon-o(1)}
}
\tag{5}
\]
different partner center-pairs \(f\) such that each \(\mathcal A_f\) contains at least
\[
\boxed{
K^{1-\epsilon-o(1)}
}
\tag{6}
\]
physical correspondence edges with
\[
S(s')-S(s)=U_*.
\]

Thus one fixed exact translation \(U_*\) coexists with many different popular group shifts \(a_f\) and many physical target pairs.

This is a characteristic-zero correspondence star and is a strictly stronger successor than a fixed group-shift value alone.

The same trichotomy holds independently on the right-port correspondence graphs \(\mathcal B_f\).

---

## 1. Exact-shift decomposition of one popular correspondence

Fix one partner \(f\).

Write
\[
E_f:=|\mathcal A_f|=K^{1-o(1)}.
\]

For each integer \(U\), put
\[
m_f(U)
=
\#\{(s,s')\in\mathcal A_f:
S(s')-S(s)=U\}.
\tag{7}
\]

Then
\[
\sum_Um_f(U)=E_f.
\tag{8}
\]

Define
\[
R_f^{\rm eff}
=
\frac{E_f^2}{\sum_Um_f(U)^2}.
\tag{9}
\]

This is the effective number of exact score shifts used by the translated-label correspondence.

If
\[
R_f^{\rm eff}\ge K^\epsilon,
\]
then \(f\) is in Branch A.

Suppose instead
\[
R_f^{\rm eff}<K^\epsilon.
\tag{10}
\]

Then
\[
\sum_Um_f(U)^2
>
K^{-\epsilon}E_f^2.
\tag{11}
\]

Since
\[
\sum_Um_f(U)=E_f,
\]
\[
\max_Um_f(U)
\ge
\frac{\sum_Um_f(U)^2}{E_f}
>
K^{-\epsilon}E_f
=
K^{1-\epsilon-o(1)}.
\tag{12}
\]

Choose one such popular exact shift
\[
U_f.
\]

Thus every non-broad partner carries a near-linear fixed-\(U_f\) subcorrespondence.

---

## 2. Many different popular \(U_f\)'s force exact-score energy

Let
\[
\mathcal F_{\rm conc}
\]
be the non-broad partners.

Assume
\[
|\mathcal F_{\rm conc}|=K^{1-o(1)};
\]
otherwise Branch A already occurs on a \(K^{1-o(1)}\) substar.

Let
\[
\mathcal U
=
\{U_f:f\in\mathcal F_{\rm conc}\}.
\]

For every
\[
U\in\mathcal U,
\]
the difference multiplicity of the **global exact score set**
\[
r_{\mathcal S}(U)
=
\#\{(S,S')\in\mathcal S^2:S'-S=U\}
\]
satisfies
\[
r_{\mathcal S}(U)
\ge
K^{1-\epsilon-o(1)},
\tag{13}
\]
because one partner with \(U_f=U\) already supplies that many distinct correspondence edges.

The strip score map is injective, so correspondence edges give distinct ordered score pairs.

If
\[
|\mathcal U|
\ge
K^{1-\epsilon-o(1)},
\tag{14}
\]
then
\[
\begin{aligned}
E_+(\mathcal S)
&=
\sum_U r_{\mathcal S}(U)^2\\
&\ge
|\mathcal U|
K^{2-2\epsilon-o(1)}\\
&\ge
K^{3-3\epsilon-o(1)}.
\end{aligned}
\tag{15}
\]

This is Branch B.

Integer BSG then gives (4) with the usual polynomial losses in \(\epsilon\).

---

## 3. Otherwise one exact \(U_*\) is shared by polynomially many partners

Assume (14) fails:
\[
|\mathcal U|<
K^{1-\epsilon-o(1)}.
\]

There are
\[
K^{1-o(1)}
\]
partners distributed among fewer than
\[
K^{1-\epsilon-o(1)}
\]
values \(U_f\).

Therefore some
\[
U_*
\]
is chosen by at least
\[
\boxed{
K^{\epsilon-o(1)}
}
\]
partners.

For every one of those partners, (12) gives
\[
m_f(U_*)
\ge
K^{1-\epsilon-o(1)}.
\]

This is Branch C.

---

## 4. Why Branch C is genuinely stronger than CP74 repeated center translation

CP74 fixes an exact translation
\[
T_*
=
S(r')-S(r)
\]
between the **center records** of many partner center-pairs.

Branch C instead fixes
\[
U_*
=
S(s')-S(s)
\]
between the **outer records participating in the popular \(a_f\)-correspondence**.

These are different edges of the global synchronized strip.

Thus on the repeated-center-\(T_*\) branch, Branch C can coexist with
\[
\boxed{
T_*\text{ fixed on centers}
\quad\text{and}\quad
U_*\text{ fixed on outer correspondence edges}.
}
\tag{16}
\]

This is the first exact arithmetic statement which couples the CP73 absolute-shift matching directly to a literal outer lift.

No new spectral variable is introduced.

---

## 5. Fixed \(U_*\) has the right physical provenance

For one correspondence edge
\[
(s,s')
\]
in Branch C:

- both \(s,s'\) are exact-\(h\) physical records;
- their upper pair scores differ by \(U_*\);
- their lower pair scores also differ by the same \(U_*\);
- both records lie on the same fixed original p-row pair;
- the translated one-port labels satisfy
  \[
  \ell_{e_0}(s)=a_f\,\ell_f(s').
  \tag{17}
  \]

Thus Branch C is a genuine four-way coupling:
\[
\boxed{
\text{fixed exact }h
+
\text{fixed p-rows}
+
\text{fixed outer exact translation }U_*
+
\text{popular translated label }a_f.
}
\tag{18}
\]

This is much narrower than the ambient two-dimensional correspondence from checkpoint 87.

---

## 6. Two-port refinement: fixed translation pair or broad pair menu

Repeat the exact-shift decomposition on the right-port correspondence
\[
\mathcal B_f
=
\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\}.
\]

For every partner on which both ports are non-broad, choose popular shifts
\[
U_f,\qquad V_f
\]
with
\[
m_f^L(U_f),m_f^R(V_f)
\ge
K^{1-\epsilon-o(1)}.
\tag{19}
\]

There are still \(K^{1-o(1)}\) such partners unless the broad exact-shift branch already occurs on one port.

Fix another small constant
\[
0<\delta<1.
\]

Let
\[
\mathcal P
=
\{(U_f,V_f)\}.
\]

Then exactly one of the following holds.

### C1. Fixed two-port exact translation pair

If
\[
|\mathcal P|
\le
K^{1-\delta},
\]
pigeonhole gives one pair
\[
\boxed{(U_*,V_*)}
\]
used by at least
\[
\boxed{K^{\delta-o(1)}}
\tag{20}
\]
different partner center-pairs.

For every one of these partners, both correspondence graphs retain
\[
K^{1-\epsilon-o(1)}
\]
physical edges at the fixed exact translations \(U_*,V_*\).

This is the genuine simultaneous triple-translation branch when combined with a repeated center translation \(T_*\).

### C2. Broad two-port translation-pair menu

If instead
\[
|\mathcal P|>
K^{1-\delta},
\tag{21}
\]
the absolute-shift star carries a near-linear menu of distinct exact outer-translation pairs
\[
(U_f,V_f).
\]

This is a genuine two-coordinate exact-lift dispersion branch.

It is **not** automatically an additive-energy / BSG branch: many distinct pairs may project to substantially smaller menus in either coordinate, and the partner count has not been squared.

If either coordinate projection itself has
\[
K^{1-\epsilon-o(1)}
\]
distinct popular values, Section 2 applies and yields the exact-score low-doubling Branch B. Otherwise (21) is retained as a separate two-port arithmetic output.

This correction is important: after first pigeonholing a fixed \(U_*\), the partner family may already have shrunk to a polynomial substar, so one cannot repeat the same exponent argument on the right port and silently keep \(K^{1-o(1)}\) partners.

---

## 7. Exact successor

The absolute-shift frontier is now reduced to four legally separated arithmetic outputs:

1. **one-port broad exact-shift overlap:** \(R_f^{\rm eff}\ge K^\epsilon\) on many partners;
2. **exact-score low doubling:** (3)--(4);
3. **fixed two-port translation pair:** on a \(K^{\delta-o(1)}\) partner substar,
   \[
   \boxed{T_*,U_*,V_*}
   \]
   may all be fixed, while each partner still carries near-linear left/right translated-label correspondences;
4. **broad translation-pair menu:** (21).

Branch 3 is the narrowest characteristic-zero target. It couples:

- one center exact translation \(T_*\);
- one left outer exact translation \(U_*\);
- one right outer exact translation \(V_*\);
- exact level \(h\);
- fixed original p-rows;
- the same CP73 popular group shift \(a_f\) on both ports.

The next algebraic/arithmetic theorem should classify this triple-translation translated-label correspondence. Rational/genus-one quotient carriers are already paid by CP76 and the rational \(k=4\) divisor theorem.

Branches 1 and 4 must remain explicit dispersion alternatives; they are not to be collapsed into BSG without an additional energy argument.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
