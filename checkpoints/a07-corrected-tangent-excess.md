# Checkpoint: A02 tangent excess transfers to every fixed cubic

For the depressed cubic \(f(u)=u^3+\kappa u\), a fixed scalar level satisfies
\[
12R=h^4+4\kappa h^2+3q^2-4\tau h.
\]

For two same-level cells define the **corrected** excess
\[
\mathcal E^\sharp
=
12(R'-R)
-(4h^3+8\kappa h-4\tau)(H-h)
-6q(Q-q)
-4\kappa(H-h)^2.
\]
Then exactly
\[
\boxed{
\mathcal E^\sharp
=
(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2\ge0.
}
\]

Therefore, for every fixed first record,
\[
\#\{r':\mathcal E^\sharp\le K\}
\ll M^\eta(1+K^{3/4}),
\]
using the existing fixed-resultant fibre theorem.

On one fixed level of population \(m\),
\[
N_\tau^\sharp(K)\ll M^\eta m(1+K^{3/4}).
\]
Hence if \(m\ge n^{1+\delta}\), then for every fixed \(\rho>0\), after deleting \(o(m^2)\) ordered record pairs one may impose
\[
\mathcal E^\sharp>m^{4/3-\rho}.
\]

This imports A02's positive quartic separation into A07 without assuming a pure cube or a sign on \(\kappa\).

Proof: notes/a07-corrected-tangent-excess.md.

Regression: experiments/a07_corrected_tangent_excess.py.
