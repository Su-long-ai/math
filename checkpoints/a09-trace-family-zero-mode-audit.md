# A09 checkpoint — pure finite-field trace families cannot see the final carry

**Status: PROVED structural no-go / search-space reduction.**

For one genuine first prime (p), all two-chord pairs inside one score row satisfy
[
omega(c)-omega(c')equiv0pmod p.
]
Therefore every exact carry (t) contributing to the normalized endpoint is (t=pk), and the live variable is the integer lift (k), not a finite-field residue.

A09 audited the current trace-function candidates against this fact.

- Fouvry--Kowalski--Michel--Sawin Type-II trace bounds allow arbitrary sparse coefficient sequences, but use one fixed finite-field kernel (K(m^bn^c)); they do not see the lifted (k).
- Xi's arbitrary-set refinement has the same fixed-kernel limitation.
- Perret-Gentil's trace-function large sieve separates finite-field Frobenius data, so the exact carries have already collapsed to zero frequency before it applies.
- Complete algebraic spectral-graph bounds are not hereditary under deleting connection-set points; main's mutual-Sidon theorem is already the surviving hereditary fourth-moment statement.

The exact viable external target is now the hybrid lifted-row variance
[
int_{mathbb T}
left|
sum_{2le N_G<n^{1-o(1)}}
rac{|S_G(	heta)|^2-N_G}{N_G}
ight|^2d	heta
ll n^{3+o(1)},
]
equivalently
[
sum_{t
e0}
left|
sum_{2le N_G<n^{1-o(1)}}
rac{C_G(t)}{N_G}
ight|^2
ll n^{3+o(1)}.
]
After the genuine (n^{-4}) normalization this is exactly the missing (n^{-1+o(1)}) per-prime bound.

**Next:** search only for hybrid finite-field/Archimedean family large sieves with a common coefficient vector and additive real twists.  If none attach, adapt a trace-family proof directly to the lifted row kernels instead of importing another pure (mathbf F_p) theorem.
