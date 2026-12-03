# Padded broad-shift placement audit: atoms and row weights match, but the missing bridge is positive-to-joint-spectrum transfer

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** exact interface audit.  The all-cross-row \((\zeta,\nu)\) Bessel theorem is type-compatible with the padded/fixed-carry physical atoms and original row weights.  It still does not bound the positive same-level reservoir, because no lower transfer to the same joint spectrum is proved.  Scalar eighth remains OPEN.

The recent all-cross-row theorem proves
\[
 {1\over p(p-1)}
 \sum_{\xi,\chi}
 \|\mathcal A_{\xi,\chi}f\|_2^2
 \ll
 M^{o(1)}n^{-2}\|f\|_2^2,                                  \tag{1}
\]
for the genuine B04-voltage / B09-quotient transform, with arbitrary
physical thinning.

This note audits whether the padded same-level source can simply be inserted
into (1).  The answer is:

* **physical atoms:** yes;
* **original row weights:** yes;
* **exact carry \(d=0\):** yes, if placed before squaring by the existing
  full-circle Fourier coefficient;
* **positive lower in the same \((\xi,\chi)\) spectrum:** not yet.

The last item is the only remaining bridge.

## 1. The four-state record is exactly a C01 conditional state

In the fixed-carry theorem, one physical record is
\[
                         e=(x,y,z,w)
\]
with the two original row chords
\[
                         c_0=(x,y),
\qquad                    c_1=(z,w),
\]
satisfying
\[
                         P(x)-P(y)
       \equiv
                         P(z)-P(w)
       =g_e
       \pmod p.
\]

C01's conditional input state is precisely
\[
                         ((x,y),(z,w)).
\]

The alternate three-code pairs
\[
 U_e=(x,w),
\qquad
 V_e=(y,z)
\]
are the same alternate A01/C01 pair vertices used by the scaled-Gram and
B09 re-pairing.

Therefore a pair of four-state records
\[
                         (e,e')
\]
is exactly one physical cross-row conditional-state edge.

No projection or artificial copy map is needed to identify the atoms.

## 2. The row weights are the same physical measure

The fixed-carry record weight is
\[
 \boxed{
                         \omega_e
       ={n^{-2}\over N_{g_e}}.
 }                                                           \tag{2}
\]

Hence one record pair carries
\[
 \boxed{
                         \omega_e\omega_{e'}
       ={n^{-4}\over N_{g_e}N_{g_{e'}}}.
 }                                                           \tag{3}
\]

This is exactly the original A01 covariance row normalization.

C01's operator convention may split (3) symmetrically:
\[
                         \omega_e\omega_{e'}
       =
 \bigl(\sqrt{\omega_e\omega_{e'}}\bigr)^2.                  \tag{4}
\]

The support-refined B09/A01 operator theorem explicitly permits this
symmetric split while retaining \(1/(N_gN_h)\) exactly once after the
square.

Thus there is no missing crossed-row denominator and no \(n^{-4}\)
double-counting issue at the atom level.

## 3. Exact same-level carry is also legally placeable

The positive padded reservoir uses
\[
                         t_e=t_{e'}\ne0.                    \tag{5}
\]

The fixed-carry theorem correctly emphasizes that (5) is an **integer
Fourier coefficient**, not a high-band Jensen identity.

For
\[
 f_\alpha(C,A,B)
   =
 \sum_{e:(C_e,A_e,B_e)=(C,A,B)}
 \omega_e\eta_e e(\alpha t_e),
\]
the \(d=0\) coefficient of the quadratic correlation is exactly the
same-level pair source.

The later row-carry placement results permit this exact scalar label to be
retained as a Hilbert/direct-sum coordinate before the B09/C01 transform.

So the carry mask itself does not obstruct (1).

## 4. What the positive source actually supplies

The same-level positive source has the form
\[
 \boxed{
 \mathcal P_0
   =
 \sum_{\substack{e,e'\\t_e=t_{e'}\ne0}}
 \omega_e\omega_{e'}\,
 1_{\rm physical\ masks}(e,e').
 }                                                           \tag{6}
\]

After the padded inverse and generic cleanup, one may also restrict (6) to
the legal critical composite \(m=pq\), broad exact \(\tau\), endpoint-
disjointness and every other already-paid support condition.

Crucially, (6) is a **positive \(\ell^1\) mass on physical edges**.

It contains no factor
\[
                         e_p(\xi\zeta(e,e'))\chi(\nu(e,e')).
\]

## 5. What the all-cross-row Bessel theorem controls

The operator upper (1) acts on
\[
 e_p(\xi\zeta(e,e'))\chi(\nu(e,e'))
\]
before the opposite rows are summed.

Equivalently, for one rooted edge measure \(\mu\) on the joint label group
\[
                         G=\mathbf F_p\times\mathbf F_p^\times,
\]
Plancherel controls
\[
 {1\over |G|}
 \sum_{\xi,\chi}
 |\widehat\mu(\xi,\chi)|^2
 =
 \sum_{\lambda\in G}\mu(\lambda)^2.                         \tag{7}
\]

The padded source (6) gives only
\[
                         \|\mu\|_1.
\]

Passing from \(\|\mu\|_1\) to the right side of (7) costs the **actual
occupied joint-label support**:
\[
 \boxed{
 \|\mu\|_2^2
 \ge
 {\|\mu\|_1^2\over|\operatorname{supp}\mu|}.
 }                                                           \tag{8}
\]

On the generic rooted fan, the joint-label map is almost injective, so the
support can be as large as the leaf set.

Thus the very fibre theorem which makes the Bessel upper sharp also shows
why positivity alone does not produce a strong spectral lower.

## 6. The trivial joint mode does not solve the problem

At
\[
                         (\xi,\chi)=(0,\mathbf 1),
\]
the Fourier coefficient is the full positive mass
\[
                         \widehat\mu(0,\mathbf1)=\|\mu\|_1.
\]

But the normalized spectral average gives this single mode only weight
\[
                         {1\over p(p-1)}
                         =n^{-4+o(1)}
\]
at the historical critical first-prime scale \(p=n^{2+o(1)}\).

Therefore retaining only the trivial mode loses far more than the desired
first-prime-scale saving.

A valid closure needs mass on a sufficiently large family of the **same
physical** joint frequencies, or another lower which is already quadratic/
quartic in the joint spectrum.

## 7. Exact flat-spectrum no-go

The logical gap can be seen on the label group itself.

Take a finite set of \(K\) distinct joint labels and put equal positive
weight
\[
                         \mu(\lambda)=P/K
\]
on them.

Then
\[
                         \|\mu\|_1=P,
\qquad
                         \|\mu\|_2^2=P^2/K.                 \tag{9}
\]

For a subgroup/coset-type support, the Fourier transform may be concentrated
on the corresponding annihilator; for a pseudorandom support it may be
nearly flat away from the trivial mode.

In either case the positive mass \(P\) by itself gives no lower stronger
than the support-priced value \(P^2/K\) in (7).

So no theorem of the form
\[
 \text{large positive same-level mass}
 \Longrightarrow
 \text{large nontrivial }(\xi,\chi)\text{ mass}
\]
follows from positivity, bounded joint-label fibres, or broad row support
alone.

## 8. Why the B09 signed lower is different

The signed B09/A02 route already has a physical phase in the coefficient.
There the existing voltage/character transform is not introduced after a
positive collapse; it is part of the literal coefficient before the
outer-row sum.

That is why the support-refined B09 contraction and the shared-character
voltage Plancherel can produce genuine savings there.

The padded/five-root source is different: it starts from the positive
same-level reservoir (6).  One cannot borrow the signed transform's lower
without proving a transfer from (6) to that same spectral state.

This distinction is exactly the operator-order warning already present in
the fixed-carry theorem.

## 9. Strongest current replacement statement

The padded broad-\(\tau\) route is now typed as
\[
\boxed{
\begin{array}{c}
\text{positive same-level physical mass}\\
\downarrow\quad\textbf{OPEN transfer}\\
\text{joint }(\zeta,\nu)\text{ spectral mass}\\
\downarrow\quad\text{PROVED}\\
n^{-1}\text{-scale all-cross-row Bessel}.
\end{array}
}
\tag{10}
\]

Everything below the open arrow is already available.

Everything above it has the correct original records, exact carry and row
weights.

Therefore the missing theorem is no longer a generic normalization audit.
It is specifically:

> **positive-to-joint-spectrum transfer:** on the broad-\(\tau\), generic
> same-level padded source, prove that a target-sized portion of the positive
> mass survives in a sufficiently rich family of the already-existing
> nontrivial voltage/quotient frequencies; or prove that failure forces an
> already-paid characteristic-zero / low-support carrier.

A valid alternative is to bypass spectral transfer and prove a direct
positive row-pair synthesis theorem at the same \(n^{-1}\) scale.

No additional five-root local decoder, native prime, \(\tau\)-menu or
joint-label fibre theorem is missing on this branch.
