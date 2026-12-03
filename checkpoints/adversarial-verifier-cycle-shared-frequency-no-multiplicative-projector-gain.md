# Adversarial verifier — one closed cycle has one graph-gap frequency, not one projector gain per edge

**Audited frontier:** the new row-normalized weighted physical cycle extraction and the signed P0 after main \`823fc141b350a15ed67943ef7cefe854b37d59fb\`.

**Status:** weighted cycle provenance survives. Exact Fourier bookkeeping proves that a \(2k\)-edge closed word supplies only one shared additive projector. Edgewise normalized square-function gains cannot be multiplied as if the cycle carried \(2k\) independent frequencies.

---

## 1. Exact closed-word Fourier identity

Let \(G=\mathbf F_p\) and let
\[
f_i:G\to\mathbf C,
\qquad
1\le i\le 2k,
\]
be coefficient functions for the physical graph-gap variable on the separate cycle edges.

For fixed orientation signs
\[
\varepsilon_i\in\{\pm1\},
\]
the closed-word contraction is
\[
T
=
\sum_{\substack{r_1,\ldots,r_{2k}\in G\\
\sum_i\varepsilon_i r_i=0}}
\prod_{i=1}^{2k}f_i(r_i).
\tag{1}
\]

With the unnormalized Fourier transform
\[
\widehat f_i(\xi)
=
\sum_{r\in G}
f_i(r)e_p(\xi r),
\]
orthogonality gives exactly
\[
\boxed{
T
=
\frac1p
\sum_{\xi\in G}
\prod_{i=1}^{2k}
\widehat f_i(\varepsilon_i\xi).
}
\tag{2}
\]

There is one physical closure equation and therefore one shared frequency
\(\xi\).

There are not \(2k\) independent Fourier selectors.

---

## 2. Why edgewise \(p^{-1}\) energies do not multiply

Define the projector-normalized edge transform
\[
\widetilde f_i(\xi)
=
\frac{\widehat f_i(\xi)}p.
\tag{3}
\]

Parseval gives
\[
\boxed{
\sum_\xi|\widetilde f_i(\xi)|^2
=
\frac1p
\sum_r|f_i(r)|^2.
}
\tag{4}
\]

Taken in isolation, (4) looks like a \(p^{-1}\) squared-energy improvement
on every edge.

But substituting (3) into the **same physical contraction** (2) gives
\[
\boxed{
T
=
p^{\,2k-1}
\sum_\xi
\prod_{i=1}^{2k}
\widetilde f_i(\varepsilon_i\xi).
}
\tag{5}
\]

The reconstruction factor is \(p^{2k-1}\).

So applying (4) independently to every edge and multiplying the apparent
\(p^{-1}\)'s is a normalization error: the inverse synthesis in (5) returns
the missing powers.

This is the cycle-level version of the shared-projector cancellation already
seen in the two-port Hilbert--Schmidt audit.

---

## 3. Only the diagonal frequency survives

If one artificially gives each edge its own frequency
\[
\xi_1,\ldots,\xi_{2k},
\]
then the physical closure relation does not average over the whole product
frequency space.

It selects the diagonal
\[
\boxed{
\xi_1=\varepsilon_1\varepsilon_2\xi_2
=\cdots
}
\tag{6}
\]
up to the fixed orientation convention.

The diagonal has only \(p\) points inside a \(p^{2k}\)-point frequency box.

Therefore separate edge Parseval estimates throw away exactly the
cross-frequency coherence that the physical cycle needs.

Any valid saving must control the product **on that shared diagonal**.

---

## 4. Exact coherence extremizer

Take one admissible closed gap pattern
\[
a_1,\ldots,a_{2k}\in G,
\qquad
\sum_i\varepsilon_i a_i=0,
\]
and set
\[
f_i(r)=1_{\{r=a_i\}}.
\]

Then
\[
\widehat f_i(\xi)=e_p(\xi a_i)
\]
has constant modulus one, while
\[
\prod_i
\widehat f_i(\varepsilon_i\xi)
=
e_p\!\left(
\xi\sum_i\varepsilon_i a_i
\right)
=
1
\]
for every \(\xi\).

Thus
\[
T
=
\frac1p\sum_\xi1
=
1.
\tag{7}
\]

There is perfect coherence along the shared frequency diagonal.

No amount of cycle length creates an additive Fourier saving on this model.

The example is a normalization extremizer, not a claim that the full cubic
B09 coefficient is a point mass. It proves that cycle closure alone cannot
supply the missing contraction.

---

## 5. The same rule applies to one physical Mellin holonomy

A closed B09 word may also carry one genuine multiplicative holonomy
constraint
\[
\prod_i\nu_i^{\sigma_i}=1.
\]

Character orthogonality gives one shared character average
\[
\frac1{p-1}\sum_\chi
\prod_i\chi(\nu_i)^{\sigma_i}.
\tag{8}
\]

Again there is one \(\chi\), not one independent character per edge.

So an edgewise local theorem in the same Mellin family cannot be applied
\(2k\) times as independent \((p-1)^{-1}\) gains unless the physical word
contains genuinely independent multiplicative constraints.

---

## 6. What the new weighted cycle theorem really supplies

The main theorem
\[
\sum_{C_{2k}}
\prod_{e\in C}\frac1{N_{g(e)}}
\ge
M^{-o(1)}
\left(\frac{A_t}{n}\right)^{2k}
\tag{9}
\]
is valid and important.

It gives:

- the correct physical closed carrier;
- the original reciprocal row weights;
- arbitrarily chosen fixed bounded cycle length once the hard mass is
  superlinear;
- clean/rainbow physical provenance.

It does **not** increase the number of independent graph-gap or Mellin
projectors.

Thus the benefit of a longer cycle must be structural: more physical edges,
more pair-center constraints, more exact carries, or a nonseparable trace
identity.

---

## 7. Acceptance gate for the current signed P0

A proposed multiedge closure must exhibit a theorem which is not reducible to

1. insert the one shared graph-gap projector;
2. apply one-edge Parseval/Bessel separately on several edges;
3. Cauchy the edge factors independently.

That scheme is normalization-sharp by (2)--(7).

A valid improvement may instead use:

- a Schatten/trace estimate on the full shared-frequency product;
- pair-center geometry coupling two or more edge kernels before Cauchy;
- a second genuinely independent physical constraint;
- cancellation in the exact carry / B09 coefficient which is nonseparable
  across the cycle.

The gain must occur **before** the shared frequency diagonal is broken into
separate edge norms.

---

## 8. Verifier verdict

**SURVIVES**

- row-normalized weighted cycle extraction;
- legal insertion of the graph-gap projector on a genuine closed word;
- retaining the full two-transition B09 coefficient as edgewise unitary
  phases.

**FALSE SHORTCUT**

\[
\boxed{
2k\text{ cycle edges}
+
\text{one shared projector}
\Longrightarrow
p^{-k}\text{ or repeated }p^{-1}\text{ gain}.
}
\]

A closed word has only one graph-gap frequency.

**LIVE SIGNED P0**

Prove a genuinely nonseparable multi-edge/two-port contraction on the shared
\(\xi\) (and shared physical \(\chi\)) diagonal.

No scalar-eighth closure is certified.
