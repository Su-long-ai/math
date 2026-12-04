# Adversarial closure verifier — full-holonomy extremizer and the exact spectral Gram gate

**Audited branch:** \`research/spectral-signed-positive-transfer\`, especially
\`notes/spectral-tensor-square-covariance-transfer.md\`.

**Status:** the tensor-square state correction, original product normalization, independent-cycle outer-record placement, and character-gauge handling **survive** this audit.  The scalar eighth estimate remains OPEN.

The exact residual is sharper than “find a nonprincipal character”:

\[
\boxed{
\text{either the true cycle holonomy has a power-deficient effective support,}
\quad
\text{or the positive source is nearly uniform over the entire native holonomy group.}
}
\]

The second branch is a genuine extremal obstruction.  Correct tensorization and bounded local fibres do not remove it.

---

## 1. What survives from the latest spectral branch

Let

\[
G=\mathbf F_p^\times,\qquad m=p-1.
\]

For the genuine one-chain twisted trace

\[
S(\chi)=\operatorname{tr}(T_\chi^k)
\]

the new branch passes to the canonical covariance space and proves

\[
\boxed{
|S(\chi)|^2
=
\operatorname{Tr}
\left(
(T_\chi\otimes\overline{T_\chi})^k
\right).
}
\tag{1}
\]

Expanding gives the genuine ordered pair-cycle measure

\[
\boxed{
|S(\chi)|^2
=
\sum_{C,C'}
B_CB_{C'}
\chi\!\left(
\frac{\mathfrak h(C)}{\mathfrak h(C')}
\right).
}
\tag{2}
\]

This fixes several historical interfaces at once.

### Row weights

The covariance atom is exactly

\[
\omega_{(e,f)}=b_e b_f,
\]

and a pair of complete cycles carries exactly

\[
B_CB_{C'}.
\]

No square root or extra copy factor is missing.

### Outer-record independence

The second tensor factor is an independent physical cycle \(C'\), not a copied version of \(C\).  Thus the old same-left-record substitution is not being reintroduced.

### Character gauge

Only the closed holonomy

\[
\mathfrak h(C)
\]

and the quotient

\[
\mathfrak h(C)/\mathfrak h(C')
\]

survive.  Vertex gauge factors telescope.  The extremizer below is therefore gauge invariant.

### Projection order

The branch explicitly requires the shared full-frequency Gramization to occur on the covariance trace **before absolute values**.  This order is necessary and survives the verifier audit.

So the remaining issue is not a hidden normalization defect.

---

## 2. Exact cycle-holonomy Fourier law

Group the original positive cycle weights by their genuine native holonomy:

\[
W(z)
=
\sum_{\mathfrak h(C)=z} B_C,
\qquad z\in G,
\]

and write

\[
M=\sum_z W(z).
\]

Then

\[
S(\chi)=\sum_z W(z)\chi(z).
\tag{3}
\]

Character orthogonality gives

\[
\boxed{
\sum_{\chi\ne1}|S(\chi)|^2
=
M^2\left(\frac{m}{R_{\rm cyc}}-1\right),
}
\tag{4}
\]

where

\[
R_{\rm cyc}
=
\frac{M^2}{\sum_zW(z)^2}.
\tag{5}
\]

Consequently

\[
\boxed{
\max_{\chi\ne1}|S(\chi)|^2
\ge
\frac{M^2}{m-1}
\left(\frac{m}{R_{\rm cyc}}-1\right).
}
\tag{6}
\]

This is the exact lower forced by positivity and multiplicative Fourier algebra alone.

---

## 3. Full-group uniformity is an exact extremizer

Take one positive cycle packet for every \(z\in G\), all with equal total weight

\[
W(z)=\frac{M}{m}.
\tag{7}
\]

Then

\[
R_{\rm cyc}=m
\]

and for every nontrivial character

\[
\boxed{
S(\chi)=0.
}
\tag{8}
\]

Nevertheless the positive tensor-square source still has total pair-cycle mass

\[
\boxed{
\sum_{C,C'}B_CB_{C'}=M^2.
}
\tag{9}
\]

Thus the following implication is false even with exact covariance normalization:

\[
\boxed{
\text{large positive pair-cycle mass}
+
\text{correct tensor-square state}
\Longrightarrow
\text{a nontrivial signed mode}.
}
\tag{10}
\]

One can realize the same abstract extremizer with disjoint local transition supports and bounded local fibres: assign each holonomy value its own physical-label copy of a cycle and give all copies equal weight.  Every prescribed local transition then has multiplicity one, while (8) still holds.

This is an abstract state-space extremizer, not a claim that the cubic physical source realizes it.  It proves that the missing theorem must use additional physical arithmetic.

---

## 4. Near-uniform extremizers give the exact quantitative barrier

Write

\[
W(z)=\frac{M}{m}(1+\varepsilon_z),
\qquad
\sum_z\varepsilon_z=0.
\tag{11}
\]

Then

\[
\sum_zW(z)^2
=
\frac{M^2}{m}
+
\frac{M^2}{m^2}\sum_z\varepsilon_z^2,
\]

hence

\[
\boxed{
\sum_{\chi\ne1}|S(\chi)|^2
=
\frac{M^2}{m}\sum_z\varepsilon_z^2.
}
\tag{12}
\]

So the signed energy measures exactly the \(L^2\)-deviation from uniform holonomy.

Equivalently, if

\[
R_{\rm cyc}=\frac{m}{1+\delta},
\tag{13}
\]

then

\[
\boxed{
\sum_{\chi\ne1}|S(\chi)|^2
=
\delta M^2
}
\tag{14}
\]

and the forced individual-mode scale is only

\[
\boxed{
\max_{\chi\ne1}|S(\chi)|^2
\ge
\frac{\delta}{m-1}M^2.
}
\tag{15}
\]

At the native root scale \(m=n^{1+o(1)}\), this is

\[
\delta\,n^{-1+o(1)}M^2.
\]

Therefore an available signed upper of order

\[
n^{-1+o(1)}M^2
\]

cannot contradict a merely constant-factor deviation from full holonomy support unless the constants and subpower terms are quantitatively separated.

A fixed-power compression

\[
R_{\rm cyc}\le n^{1-\eta}
\]

is much stronger and does create the desired gap.  This matches the new spectral branch.

---

## 5. The full-frequency Gram placement is necessary but not sufficient for closure

The spectral branch correctly observes that raw tensor adjacency does not imply the all-\(\delta\) pair-score and potential-product relations.

Hence one still needs the typed Gram statement, schematically

\[
\mathcal G_{\rm ff}
\left[
(T_\chi\otimes\overline{T_\chi})^k
\right]
=
\sum_{\alpha=1}^{O(1)}
A_{\alpha,\chi}^*
K_{\alpha,\chi}^{\rm all-\delta}
A_{\alpha,\chi}.
\tag{16}
\]

This is the live **operator-placement gate**.

But even if (16) is proved perfectly, it only supplies the signed upper.  The uniform extremizer (7) has no nonprincipal lower to contradict.

Therefore

\[
\boxed{
\text{full-frequency Gram placement}
\ne
\text{positive-to-signed closure}.
}
\tag{17}
\]

After (16), the near-uniform holonomy branch remains an independent arithmetic residual.

---

## 6. Local bounded fibres do not pay the near-uniform branch

Suppose every prescribed local B09 value has only \(L=n^{o(1)}\) completions.

That controls one local fibre.

It does not control the number of different global products

\[
\mathfrak h(C)
\]

obtained around a closed cycle.

The uniform model can have local multiplicity one and still occupy all \(m\) holonomy values evenly.

Thus the shortcut

\[
\boxed{
\text{bounded local B09 completion}
\Longrightarrow
R_{\rm cyc}\ll n^{1-\eta}
}
\tag{18}
\]

is false without an additional global relation.

This is the cycle-level analogue of the secant-code obstruction:

- a fixed secant has tiny fibre, but there may be \(U^{2-o(1)}\) secants;
- a fixed local B09 value has tiny fibre, but there may be \(p^{1-o(1)}\) global holonomies.

Small fibres do not imply a small image.

---

## 7. The four-route residuals now have the same abstract shape

After the latest parallel progress:

### Global pricing

Prime-name entropy has collapsed to exact rational secant entropy.

The residual is a diffuse exact-direction field.

### Multi-prime entropy

The relevant residual can be compressed further to large fresh denominator/asymmetric factors.

The residual is a diffuse arithmetic-factor field unless one fresh prime recurs.

### Incidence

Pure two-row thin-carrier incidence is saturated.

The useful residual requires a shared carrier reused by three or more physical records, or a recurrent one-row fresh-prime carrier.

### Spectral

Tensor covariance typing is now correct.

The residual is near-uniform native cycle holonomy unless a nonprincipal mode is forced.

So all four branches have reached the same meta-obstruction:

\[
\boxed{
\text{small fibres are proved;}
\qquad
\text{the surviving image can still be maximally broad.}
}
\tag{19}
\]

The next closure theorem must exploit **correlation between those broad images on the same physical source**, not prove another isolated decoder.

---

## 8. No automatic bridge from broad secants to nonuniform holonomy

It is tempting to combine the two surviving broad branches by asserting

\[
\text{broad exact rational secants}
\Longrightarrow
\text{nonuniform B09 holonomy}.
\]

No such implication is currently justified.

The secant state is produced from the true moment coordinates of a physical row pair after the fixed projection tuple is applied.

The B09 holonomy is a multiplicative closed-word invariant on an ordered cycle and is gauge invariant only after the full product is formed.

The two constructions use different state spaces and different projection orders.

Therefore a valid bridge must be an actual same-atom intertwiner or a characteristic-zero identity on the same pair-cycle covariance records.

Pure support cardinalities cannot be multiplied.

---

## 9. A falsifiable combined successor

A useful next theorem can now be stated without ambiguity.

> **Same-source broadness inverse.**  
> On one original weighted pair-cycle covariance source, suppose the native B09 holonomy has
> \[
> R_{\rm cyc}\ge n^{1-o(1)}.
> \]
> Then either
> 1. a power fraction of the same covariance mass has a recurrent fresh denominator prime / bounded-degree characteristic-zero carrier that is payable by the incidence branch; or
> 2. the exact rational secant/asymmetric-denominator labels on those same atoms have a quantitative collision strong enough to contradict the diffuse global-pricing branch.

The quantifiers “same source” and “same covariance atoms” are essential.

A weaker theorem asserting broadness in one projection and structure in another after separate pigeonholes can lose the whole source.

---

## 10. Alternative spectral successor: arithmetic holonomy collision

Instead of bridging to denominator/secant data, one may attack the spectral residual directly.

The exact quantity to improve is

\[
\sum_zW(z)^2.
\]

The uniform floor is

\[
\frac{M^2}{m}.
\]

A physical theorem of the form

\[
\boxed{
\sum_zW(z)^2
\ge
\frac{M^2}{m}
+
n^{-1+\eta}M^2
}
\tag{20}
\]

for some fixed \(\eta>0\) would force a nonprincipal character above the existing \(n^{-1}\)-scale upper once the Gram placement is complete.

Equivalently, one needs a power-sized **excess holonomy collision count above the uniform baseline**, not merely many cycles.

This is the cleanest spectral-only target.

---

## 11. Verifier verdict

**SURVIVES**

- tensor-square covariance state;
- exact \(b_eb_f\) covariance atom;
- exact \(B_CB_{C'}\) pair-cycle normalization;
- independent physical outer cycles;
- gauge-invariant holonomy quotient;
- projection order “Gram before absolute value”;
- exact effective-support Fourier law.

**FALSE SHORTCUTS**

\[
\boxed{
\text{correct tensorization}
\Longrightarrow
\text{large nonprincipal mode}
}
\]

and

\[
\boxed{
\text{bounded local B09 fibres}
\Longrightarrow
\text{power-small global holonomy support}.
}
\]

The full-group uniform extremizer disproves both at the abstract state-space level.

**LIVE OPERATOR GATE**

Prove the exact same-source full-frequency Gram placement (16).

**LIVE ARITHMETIC GATE**

After that, pay or rule out

\[
\boxed{
R_{\rm cyc}\ge n^{1-o(1)}.
}
\]

The strongest combined successor is a same-covariance-source inverse connecting this near-uniform holonomy branch to the already-isolated fresh-denominator / shared-carrier incidence residual.

The unrestricted scalar eighth remains OPEN.
