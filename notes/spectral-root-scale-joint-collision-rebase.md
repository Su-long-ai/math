# Spectral branch — scale-generic joint \((H,\nu)\) collision lower and the root-scale \(n^2\) gain

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED scale-generic normalization theorem. The bank-first raw-to-row-normalized source bridge remains OPEN.**

The historical C08 joint voltage/character lower was evaluated at the old
first-prime scale
\[
p=n^{2+o(1)}.
\]
Its final lower
\[
\mathcal E_{H,\nu}\gg M^{-o(1)}D_t^8/n^{16}
\]
therefore hid a simple scale dependence: two powers of \(p\) enter only
because the positive common-boundary word mass is partitioned into
\(p(p-1)\) physical joint cells.

The current main branch now has a bank-first globally root-injective native
prime at
\[
p=n^{1+o(1)}
\]
on an excess-carrying marked source. This note separates the two issues.

1. **If** one has the same fixed-level endpoint-disjoint reciprocal-row mass
   \(D_t\) on any native prime \(p\), the C04--C02--C01 positive chain and the
   joint \((H,\nu)\) Plancherel identity give the exact scale-generic lower
   \[
   \boxed{
   \mathcal E_{H,\nu}
   \gg
   M^{-o(1)}
   \frac{D_t^8}{n^{12}p^2}.
   }
   \]
2. Therefore changing only the native prime scale from \(p\asymp n^2\) to
   \(p\asymp n\) improves the lower by exactly \(n^2\), from \(n^{-16}\) to
   \(n^{-14}\).
3. This is not an additional Fourier/projector saving. It is merely the
   smaller cardinality of the **same physical joint cell space**.
4. It is not yet proved here that the bank-first raw marked source supplies
   a root-scale \(D_t\) of the required strength. That is now the exact
   source-normalization interface.

---

## 1. Fixed-level physical input

Fix one genuine first prime \(p\), one exact nonzero level \(t\), and the
usual live generic role/chart masks.

Let
\[
D_t
\]
be the actual endpoint-disjoint, different-row covariance mass with the
original reciprocal-row weights
\[
\frac1{N_gN_h}.
\]

All statements below use the same original \(N_g\)'s. No crossed-row
population or unit record weight is substituted.

The C04 Cartesian cross-code theorem gives
\[
\boxed{
P_{\rm cross}
\gg
M^{-o(1)}
\frac{D_t^2}{n^2}
}
\tag{1}
\]
on the supercritical branch after the same-code contribution is removed.

The deterministic C02 port split retains a fixed fraction, so for the
actual two-port walk mass \(P\),
\[
\boxed{
P
\gg
M^{-o(1)}
\frac{D_t^2}{n^2}.
}
\tag{2}
\]

Neither (1) nor (2) uses the numerical size of \(p\), beyond the standard
live first-prime algebraic fibre hypotheses.

---

## 2. Common-boundary amplification

Every retained two-port walk has one ordered physical graph boundary
\[
\beta=(a,b).
\]
There are at most \(n^2\) ordered boundaries.

Let \(P_\beta\) be the true retained two-port mass at boundary \(\beta\).
Then
\[
\sum_\beta P_\beta=P.
\]

The common-boundary positive pair mass is
\[
\Theta
=
\sum_\beta P_\beta^2
\]
after the already-paid identical-walk/diagonal cleanup. On the hard
supercritical carrier the diagonal is lower order, so Cauchy gives
\[
\boxed{
\Theta
\gg
M^{-o(1)}
\frac{P^2}{n^2}.
}
\tag{3}
\]

Combining (2)--(3),
\[
\boxed{
\Theta
\gg
M^{-o(1)}
\frac{D_t^4}{n^6}.
}
\tag{4}
\]

This is exactly the normalization underlying the historical
\(\Theta\ge n^{2+8\delta-o(1)}\) when
\(D_t\ge n^{2+2\delta-o(1)}\).

---

## 3. Joint voltage/character cells

Every genuine common-boundary closed word \(C\) carries

- its physical B04/multilevel additive voltage
  \[
  H(C)\in\mathbf F_p;
  \]
- its physical one-character B09 holonomy
  \[
  \nu(C)\in\mathbf F_p^\times.
  \]

Let
\[
M_{H,\nu}
=
\sum_{\substack{C\\H(C)=H,\ \nu(C)=\nu}}w(C)
\]
with the original positive word weights.

Then
\[
\Theta=\sum_{H,\nu}M_{H,\nu}.
\]

The genuine joint collision is
\[
\mathcal E_{H,\nu}
=
\sum_{H,\nu}M_{H,\nu}^2
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
|\mathcal F(\xi,\chi)|^2.
\tag{5}
\]

This is the same physical additive \(\times\) multiplicative Plancherel
identity proved by C08. No new frequency coordinate is introduced.

---

## 4. Scale-generic lower

There are exactly
\[
p(p-1)
\]
joint cells. Cauchy gives
\[
\mathcal E_{H,\nu}
\ge
\frac{\Theta^2}{p(p-1)}.
\tag{6}
\]

Insert (4):
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}
{n^{12}p(p-1)}.
}
\tag{7}
\]

For \(p\to\infty\),
\[
p(p-1)=p^{2+o(1)},
\]
so
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}{n^{12}p^2}.
}
\tag{8}
\]

This is the scale-generic form.

---

## 5. Historical scale versus bank-first root scale

### Historical first-prime scale

For
\[
p=n^{2+o(1)},
\]
(8) gives
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}{n^{16}}.
}
\tag{9}
\]

This is exactly C08 checkpoint 24/25.

### Root scale

For
\[
p=n^{1+o(1)},
\]
(8) instead gives
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}{n^{14}}.
}
\tag{10}
\]

Thus the root-scale native prime improves the genuine signed collision lower
by
\[
\boxed{n^{2-o(1)}.}
\tag{11}
\]

This is precisely the gap identified by the old incidence-floor audit:
at
\[
B_t\asymp D_t/n,
\qquad
J_t\asymp D_t/n^2,
\]
the old generic upper has floor
\[
B_t^2J_t^6
\asymp
D_t^8/n^{14}.
\]

So root scale moves the physical lower from two powers below the incidence
floor **onto the critical incidence line**.

---

## 6. Why this does not violate the projector-normalization no-go

The shared-projector audit says one may not take the old
\(p=n^{2+o(1)}\) positive collision lower and append another formal
\(p^{-1}\) from the same voltage projector.

Nothing of that kind occurs here.

Equation (6) is used exactly once.

The difference between (9) and (10) is only that the physical group itself
has changed from size
\[
p\asymp n^2
\]
to
\[
p\asymp n.
\]

Thus the actual number of physical joint cells changes from
\[
p(p-1)=n^{4+o(1)}
\]
to
\[
p(p-1)=n^{2+o(1)}.
\]

No projector is reused and no orthogonality normalization is stacked.

---

## 7. The local joint closing theorem is scale-stable

The one-character/all-row closing theorem used by the C08 collision upper
has the form

\[
\text{fixed physical source chord}
+
\text{prescribed graph voltage}
+
\text{prescribed B09 quotient phase}
\Longrightarrow
M^{o(1)}
\text{ target records}.
\]

Its proof uses

- the exact nonzero level \(t\);
- the binary cubic-difference divisor theorem;
- the fixed-boundary B09 quadratic closing equation;
- original record provenance.

The numerical relation \(p\asymp n^2\) is not used in the local fibre
argument. Deleting to a globally root-injective \(p\asymp n\) subset can
only reduce the number of target records.

Thus the **local arithmetic closing interface** is compatible with a
root-scale rerun.

What is not automatic is the global positive source normalization.

---

## 8. Exact source bridge still required

Main now proves a bank-first root-injective hard dyad with
\[
p\asymp n
\]
and
\[
R^{\rm inj}_{p,t}
=
M^{-o(1)}R_t
\]
on the retained marked dyad, together with private necklaces / parallel
ladders on that same physical carrier.

Those are raw record counts.

The C08 lower (1)--(10), by contrast, starts from
\[
D_t,
\]
the reciprocal-row endpoint-disjoint covariance mass.

Therefore one may **not** yet substitute the bank-first raw hard dyad into
(10) without a new theorem proving that the marked root-scale source retains
the required row-normalized covariance mass.

The exact missing arrow is
\[
\boxed{
\text{bank-first root-scale raw excess}
\longrightarrow
\text{root-scale endpoint-disjoint reciprocal-row }D_t
}
\tag{12}
\]
with no fixed-power loss.

This is now a normalization problem, not a character-retention or
joint-collision problem.

---

## 9. Consequence if the source bridge is proved

If (12) supplies the same hard-level inverse
\[
D_t\ge n^{2+2\delta-o(1)},
\]
then (10) gives
\[
\mathcal E_{H,\nu}
\ge
n^{2+16\delta-o(1)}.
\tag{13}
\]

At the old incidence floors the generic upper is exactly the same
\(n^{-14}\) normalization before fixed-power structural gains.

Therefore **any** genuine fixed-power improvement already available on the
root-scale carrier—one-port spectral saving, edge-uniform two-port
coherence saving, or a concentration inverse—would become potentially
decisive. One no longer needs a second formal \(p^{-1}\) projector.

This is the highest-value consequence of the root-scale rebase.

---

## Verdict

**PROVED:** the C08 joint collision lower at arbitrary native prime scale is
\[
\mathcal E_{H,\nu}
\gg
M^{-o(1)}D_t^8/(n^{12}p^2).
\]

**PROVED:** at \(p\asymp n\) the historical missing \(n^2\) normalization
gap disappears.

**PROVED:** the local B04/B09 closing fibres are compatible with deleting to
a root-scale root-injective carrier.

**OPEN:** show that the bank-first raw marked hard dyad retains the required
reciprocal-row endpoint-disjoint \(D_t\) at root scale.

The unrestricted scalar eighth remains OPEN.
