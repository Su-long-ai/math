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

## 6. Right-port synchronization

Repeat the same decomposition for
\[
\mathcal B_f
=
\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\}.
\]

For the same partner \(f\), define
\[
V(u,u')=S(u')-S(u).
\]

After one finite trichotomy refinement, one obtains either:

1. broad exact-shift support on a port;
2. the exact-score low-doubling Branch B;
3. fixed translations
   \[
   U_*,V_*
   \]
   on a polynomial partner substar, with
   \[
   K^{1-\epsilon-o(1)}
   \]
   left/right correspondence edges per partner.

Hence the hardest surviving branch may assume
\[
\boxed{
T_*,U_*,V_*
}
\tag{19}
\]
all fixed simultaneously, together with the CP73 common shifts \(a_f\).

---

## 7. Exact successor

The frontier has now moved from a vague “absolute shift versus lift” question to a finite source/target translation problem.

On the hardest branch fix:

- anchor center pair \(e_0\);
- partner center translation \(T_*\);
- left outer translation \(U_*\);
- right outer translation \(V_*\);
- exact level \(h\);
- original p-row pair;
- CP73 popular group shift \(a_f\).

Every retained partner \(f\) supports
\[
K^{1-\epsilon-o(1)}
\]
physical left edges and
\[
K^{1-\epsilon-o(1)}
\]
physical right edges satisfying these exact translations.

The next algebraic/arithmetic theorem should classify this **triple-translation translated-label correspondence**.

A valid closure is now much more plausible:

- rational/genus-one quotient carriers are already paid by CP76 and the rational \(k=4\) divisor theorem;
- a remaining positive-dimensional component must be genuinely higher-genus or finite-field-only;
- broad exact-shift alternatives have been isolated explicitly rather than hidden inside \(a_f\).

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
